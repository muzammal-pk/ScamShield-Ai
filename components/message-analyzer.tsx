"use client";

import { useState } from "react";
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
    </form>
  );
}
