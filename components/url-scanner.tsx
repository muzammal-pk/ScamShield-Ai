"use client";

import { useState } from "react";
import { AnalysisResult } from "@/components/analysis-result";
import type { MessageAnalysis } from "@/lib/message-analysis";
import type { UrlReputation } from "@/lib/url-check";

type UrlResult = MessageAnalysis & {
  url: string;
  evidence: UrlReputation;
};

function isUrlResult(value: unknown): value is UrlResult {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const result = value as UrlResult;
  return (
    typeof result.url === "string" &&
    (result.riskLevel === "low" ||
      result.riskLevel === "medium" ||
      result.riskLevel === "high") &&
    typeof result.why === "string" &&
    Array.isArray(result.nextSteps) &&
    result.evidence !== null &&
    typeof result.evidence === "object"
  );
}

export function UrlScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<UrlResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        const messageText =
          data !== null &&
          typeof data === "object" &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "The link check failed.";
        setError(messageText);
        return;
      }
      if (!isUrlResult(data)) {
        setError("The link check returned an unexpected result.");
        return;
      }
      setResult(data);
    } catch {
      setError("Could not reach the link check.");
    } finally {
      setPending(false);
    }
  }

  const evidence = result?.evidence;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="url" className="text-sm font-medium">
          Check one link
        </label>
        <input
          id="url"
          name="url"
          type="text"
          inputMode="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          required
          placeholder="https://example.com"
          aria-invalid={error ? true : undefined}
          className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-950 outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-200"
        />
      </div>
      <button
        type="submit"
        disabled={pending || url.trim().length === 0}
        className="h-11 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950"
      >
        {pending ? "Checking…" : "Check link"}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      ) : null}
      {evidence ? (
        <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
          VirusTotal engines: {evidence.malicious} malicious,{" "}
          {evidence.suspicious} suspicious, {evidence.harmless} harmless,{" "}
          {evidence.undetected} undetected.
          {evidence.pending ? " This scan is still running." : ""}
        </p>
      ) : null}
      {result ? <AnalysisResult result={result} /> : null}
    </form>
  );
}
