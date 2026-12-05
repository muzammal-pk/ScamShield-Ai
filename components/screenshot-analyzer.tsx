"use client";

import { useState } from "react";
import { useCheckSubmit } from "@/components/use-check-submit";
import {
  isMessageAnalysis,
  type MessageAnalysis,
} from "@/lib/message-analysis";

export function ScreenshotAnalyzer({
  clearSignal,
  onStart,
  onChecked,
}: {
  clearSignal: number;
  onStart: () => void;
  onChecked: (
    name: string,
    previewUrl: string,
    analysis: MessageAnalysis,
  ) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const { error, pending, onSubmit } = useCheckSubmit({
    path: "/api/analyze-screenshot",
    formData: () => {
      const body = new FormData();
      if (file) {
        body.set("image", file);
      }
      return body;
    },
    failed: "The screenshot check failed.",
    unreachable: "Could not reach the screenshot check.",
    unexpected: "The screenshot check returned an unexpected result.",
    accept: isMessageAnalysis,
    clearSignal,
    onStart,
    onAccepted: (analysis) => {
      if (!file) {
        return;
      }
      onChecked(file.name, URL.createObjectURL(file), analysis);
    },
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="screenshot" className="text-sm font-medium">
          Check one screenshot
        </label>
        <input
          id="screenshot"
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          aria-invalid={error ? true : undefined}
          className="w-full text-sm text-zinc-700 file:mr-3 file:h-11 file:rounded-lg file:border-0 file:bg-zinc-950 file:px-4 file:text-sm file:font-medium file:text-white dark:text-zinc-300 dark:file:bg-zinc-100 dark:file:text-zinc-950"
        />
      </div>
      <button
        type="submit"
        disabled={pending || file === null}
        className="h-11 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950"
      >
        {pending ? "Checking…" : "Check screenshot"}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      ) : null}
    </form>
  );
}
