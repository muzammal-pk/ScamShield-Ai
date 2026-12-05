import { AnalysisError } from "@/lib/analysis-error";
import {
  readEngineStats,
  urlId,
  type UrlReputation,
} from "@/lib/url-input";

export type { UrlReputation } from "@/lib/url-input";
export { readEngineStats, readUrl, urlId } from "@/lib/url-input";

const VIRUSTOTAL_API = "https://www.virustotal.com/api/v3";

function reputationValue(raw: unknown): number | null {
  return typeof raw === "number" && Number.isFinite(raw) ? raw : null;
}

async function virustotal(
  path: string,
  apiKey: string,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(`${VIRUSTOTAL_API}${path}`, {
    ...init,
    headers: {
      "x-apikey": apiKey,
      ...(init?.headers ?? {}),
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new AnalysisError(
      "VirusTotal rejected VIRUSTOTAL_API_KEY. Check .env.local and restart the server.",
      502,
    );
  }
  if (response.status === 429) {
    throw new AnalysisError(
      "VirusTotal is rate limited. Wait a minute, then check one link.",
      429,
    );
  }

  return response;
}

function reportFromAttributes(
  attributes: unknown,
  pending: boolean,
): UrlReputation | null {
  if (attributes === null || typeof attributes !== "object") {
    return null;
  }
  const record = attributes as {
    last_analysis_stats?: unknown;
    stats?: unknown;
    reputation?: unknown;
  };
  const stats = readEngineStats(record.last_analysis_stats ?? record.stats);
  if (!stats) {
    return null;
  }
  return {
    ...stats,
    reputation: reputationValue(record.reputation),
    pending,
  };
}

export async function lookupUrl(url: string): Promise<UrlReputation> {
  const apiKey = process.env.VIRUSTOTAL_API_KEY?.trim();
  if (!apiKey) {
    throw new AnalysisError(
      "VIRUSTOTAL_API_KEY is not set. Add it to .env.local and restart the server.",
      500,
    );
  }

  const report = await virustotal(`/urls/${urlId(url)}`, apiKey);
  if (report.ok) {
    const body: unknown = await report.json();
    const attributes =
      body !== null && typeof body === "object"
        ? (body as { data?: { attributes?: unknown } }).data?.attributes
        : undefined;
    const parsed = reportFromAttributes(attributes, false);
    if (parsed) {
      return parsed;
    }
    throw new AnalysisError("VirusTotal returned an unreadable report.", 502);
  }

  if (report.status !== 404) {
    throw new AnalysisError("VirusTotal could not check this link.", 502);
  }

  const submitted = await virustotal("/urls", apiKey, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ url }),
  });
  if (!submitted.ok) {
    throw new AnalysisError("VirusTotal could not check this link.", 502);
  }

  const submittedBody: unknown = await submitted.json();
  const analysisId =
    submittedBody !== null && typeof submittedBody === "object"
      ? (submittedBody as { data?: { id?: unknown } }).data?.id
      : undefined;
  if (typeof analysisId !== "string" || analysisId.length === 0) {
    throw new AnalysisError("VirusTotal returned an unreadable scan.", 502);
  }

  for (let attempt = 0; attempt < 2; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const analysis = await virustotal(
      `/analyses/${encodeURIComponent(analysisId)}`,
      apiKey,
    );
    if (!analysis.ok) {
      continue;
    }
    const body: unknown = await analysis.json();
    const attributes =
      body !== null && typeof body === "object"
        ? (body as { data?: { attributes?: { status?: unknown } } }).data
            ?.attributes
        : undefined;
    const status =
      attributes !== null &&
      typeof attributes === "object" &&
      "status" in attributes
        ? attributes.status
        : undefined;
    const pending = status !== "completed";
    const parsed = reportFromAttributes(attributes, pending);
    if (parsed && !pending) {
      return parsed;
    }
    if (parsed && attempt === 1) {
      return parsed;
    }
  }

  return {
    malicious: 0,
    suspicious: 0,
    harmless: 0,
    undetected: 0,
    reputation: null,
    pending: true,
  };
}
