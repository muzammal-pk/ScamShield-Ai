"use client";

import { useState } from "react";
import { buttonClass, errorClass, fieldClass } from "@/components/check-styles";
import { useCheckSubmit } from "@/components/use-check-submit";
import { isMessageAnalysis, type MessageAnalysis } from "@/lib/message-analysis";
import type { ReplyLanguage } from "@/lib/reply-language";
import type { UrlReputation } from "@/lib/url-input";

type UrlResult = MessageAnalysis & {
  url: string;
  evidence: UrlReputation;
};

function isUrlResult(value: unknown): value is UrlResult {
  if (!isMessageAnalysis(value)) {
    return false;
  }
  const record = value as UrlResult;
  return (
    typeof record.url === "string" &&
    record.evidence !== null &&
    typeof record.evidence === "object"
  );
}

export function UrlScanner({
  language,
  clearSignal,
  onStart,
  onChecked,
}: {
  language: ReplyLanguage;
  clearSignal: number;
  onStart: () => void;
  onChecked: (
    url: string,
    evidence: UrlReputation,
    analysis: MessageAnalysis,
  ) => void;
}) {
  const [url, setUrl] = useState("");
  const { error, pending, onSubmit } = useCheckSubmit({
    path: "/api/analyze-url",
    body: { url, language },
    failed: "The link check failed.",
    unreachable: "Could not reach the link check.",
    unexpected: "The link check returned an unexpected result.",
    accept: isUrlResult,
    clearSignal,
    onStart,
    onAccepted: (result) =>
      onChecked(result.url, result.evidence, {
        riskLevel: result.riskLevel,
        why: result.why,
        nextSteps: result.nextSteps,
      }),
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="url" className="sr-only">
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
          className={`${fieldClass} h-12`}
        />
      </div>
      <button
        type="submit"
        disabled={pending || url.trim().length === 0}
        className={buttonClass}
      >
        {pending ? "Checking…" : "Check link"}
      </button>
      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
