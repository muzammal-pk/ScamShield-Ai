"use client";

import { useState } from "react";
import { buttonClass, errorClass, fieldClass } from "@/components/check-styles";
import { useCheckSubmit } from "@/components/use-check-submit";
import {
  isMessageAnalysis,
  type MessageAnalysis,
} from "@/lib/message-analysis";

export function MessageAnalyzer({
  clearSignal,
  onStart,
  onChecked,
}: {
  clearSignal: number;
  onStart: () => void;
  onChecked: (message: string, analysis: MessageAnalysis) => void;
}) {
  const [message, setMessage] = useState("");
  const { error, pending, onSubmit } = useCheckSubmit({
    path: "/api/analyze-message",
    body: { message },
    failed: "The message check failed.",
    unreachable: "Could not reach the analyzer.",
    unexpected: "The analyzer returned an unexpected result.",
    accept: isMessageAnalysis,
    clearSignal,
    onStart,
    onAccepted: (analysis) => onChecked(message.trim(), analysis),
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="sr-only">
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
          className={`${fieldClass} min-h-64 py-3`}
        />
      </div>
      <button
        type="submit"
        disabled={pending || message.trim().length === 0}
        className={buttonClass}
      >
        {pending ? "Checking…" : "Check message"}
      </button>
      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
