export type UrlReputation = {
  malicious: number;
  suspicious: number;
  harmless: number;
  undetected: number;
  reputation: number | null;
  pending: boolean;
};

export function readUrl(body: unknown): { url: string } | { error: string } {
  if (body === null || typeof body !== "object") {
    return { error: "Send a JSON object with a url string." };
  }

  const value = (body as { url?: unknown }).url;
  if (typeof value !== "string") {
    return { error: "URL must be a string." };
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { error: "Paste a link to check." };
  }
  if (trimmed.length > 2000) {
    return { error: "That link is too long." };
  }

  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return { error: "Enter a valid link." };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { error: "Only http and https links can be checked." };
  }
  if (parsed.username || parsed.password) {
    return { error: "Remove the username and password from the link." };
  }
  if (parsed.hostname.length === 0) {
    return { error: "Enter a valid link." };
  }

  return { url: parsed.toString() };
}

export function urlId(url: string): string {
  return Buffer.from(url, "utf8").toString("base64url");
}

export function readEngineStats(
  raw: unknown,
): Pick<
  UrlReputation,
  "malicious" | "suspicious" | "harmless" | "undetected"
> | null {
  if (raw === null || typeof raw !== "object") {
    return null;
  }
  const stats = raw as Record<string, unknown>;
  const count = (key: string) => {
    const value = stats[key];
    return typeof value === "number" && Number.isFinite(value) && value >= 0
      ? value
      : 0;
  };
  return {
    malicious: count("malicious"),
    suspicious: count("suspicious"),
    harmless: count("harmless"),
    undetected: count("undetected"),
  };
}
