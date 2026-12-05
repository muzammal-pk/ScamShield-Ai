"use client";

import { useState } from "react";
import type { MessageAnalysis, RiskLevel } from "@/lib/message-analysis";

const RISK_LABEL: Record<RiskLevel, string> = {
  low: "Low risk",
  medium: "Medium risk",
  high: "High risk",
};

const RISK_STYLE: Record<RiskLevel, string> = {
  low: "border-emerald-600 text-emerald-800 dark:text-emerald-300",
  medium: "border-amber-600 text-amber-800 dark:text-amber-300",
  high: "border-red-600 text-red-800 dark:text-red-300",
};

function isAnalysis(value: unknown): value is MessageAnalysis {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const result = value as MessageAnalysis;
  return (
    (result.riskLevel === "low" ||
      result.riskLevel === "medium" ||
      result.riskLevel === "high") &&
    typeof result.why === "string" &&
    Array.isArray(result.nextSteps)
  );
}

export function MessageAnalyzer() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<MessageAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        const messageText =
          data !== null &&
          typeof data === "object" &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "The message check failed.";
        setError(messageText);
        return;
      }
      if (!isAnalysis(data)) {
        setError("The analyzer returned an unexpected result.");
        return;
      }
      setResult(data);
    } catch {
      setError("Could not reach the analyzer.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Paste a message
        </label>
        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={8}
          required
          placeholder="Paste the text you received..."
          aria-invalid={error ? true : undefined}
          className="min-h-40 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-950 outline-none focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-200"
        />
      </div>
      <button
        type="submit"
        disabled={pending || message.trim().length === 0}
        className="h-11 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950"
      >
        {pending ? "Checking…" : "Check message"}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      ) : null}
      {result ? (
        <section aria-live="polite" className="flex flex-col gap-3">
          <p
            className={`w-fit rounded-full border px-3 py-1 text-sm font-medium ${RISK_STYLE[result.riskLevel]}`}
          >
            {RISK_LABEL[result.riskLevel]}
          </p>
          <div>
            <h2 className="text-sm font-medium">Why</h2>
            <p className="mt-1 text-base leading-7">{result.why}</p>
          </div>
          <div>
            <h2 className="text-sm font-medium">Next steps</h2>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-base leading-7">
              {result.nextSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </form>
  );
}
