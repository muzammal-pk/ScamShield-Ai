"use client";

import { useState } from "react";
import {
  AnalysisResult,
  type ScanResult,
} from "@/components/analysis-result";
import { MessageAnalyzer } from "@/components/message-analyzer";
import { ScreenshotAnalyzer } from "@/components/screenshot-analyzer";
import { UrlScanner } from "@/components/url-scanner";
import type { MessageAnalysis } from "@/lib/message-analysis";
import type { UrlReputation } from "@/lib/url-input";

const CHECKS = [
  {
    id: "message",
    label: "Message",
    hint: "Paste text you received",
  },
  {
    id: "link",
    label: "Link",
    hint: "Check one address",
  },
  {
    id: "screenshot",
    label: "Screenshot",
    hint: "Upload one image",
  },
] as const;

type CheckId = (typeof CHECKS)[number]["id"];

const PANEL_COPY: Record<CheckId, { title: string; detail: string }> = {
  message: {
    title: "Paste a message",
    detail: "The words stay on this page. Gemini explains the risk.",
  },
  link: {
    title: "Check one link",
    detail: "VirusTotal counts the engines. This app does not open the link.",
  },
  screenshot: {
    title: "Check one screenshot",
    detail: "Use a PNG, JPEG, or WebP under 4 MB. Gemini reads the image.",
  },
};

export function ScanDesk() {
  const [mode, setMode] = useState<CheckId>("message");
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [clearSignal, setClearSignal] = useState(0);
  const panel = PANEL_COPY[mode];

  function replaceScan(next: ScanResult | null) {
    setScan((current) => {
      if (current?.kind === "screenshot") {
        URL.revokeObjectURL(current.previewUrl);
      }
      return next;
    });
  }

  function clearScan() {
    replaceScan(null);
    setClearSignal((current) => current + 1);
  }

  function showMessage(message: string, analysis: MessageAnalysis) {
    replaceScan({ kind: "message", message, analysis });
  }

  function showLink(
    url: string,
    evidence: UrlReputation,
    analysis: MessageAnalysis,
  ) {
    replaceScan({ kind: "link", url, evidence, analysis });
  }

  function showScreenshot(
    name: string,
    previewUrl: string,
    analysis: MessageAnalysis,
  ) {
    replaceScan({ kind: "screenshot", name, previewUrl, analysis });
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-6 lg:grid-cols-[16rem_minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-6 lg:px-8 lg:py-8">
      <header className="flex flex-col gap-6 lg:sticky lg:top-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-zinc-500">ScamShield AI</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Detect the threat.
          </h1>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Understand the risk. Stay protected.
          </p>
        </div>
        <nav aria-label="What to check" className="grid gap-2">
          {CHECKS.map((check) => {
            const selected = mode === check.id;
            return (
              <button
                key={check.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setMode(check.id)}
                className={`rounded-2xl border px-4 py-3 text-left ${
                  selected
                    ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-200 bg-white text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                }`}
              >
                <span className="block text-sm font-medium">{check.label}</span>
                <span
                  className={`mt-1 block text-sm ${
                    selected
                      ? "text-zinc-300 dark:text-zinc-600"
                      : "text-zinc-500"
                  }`}
                >
                  {check.hint}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      <section className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">{panel.title}</h2>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {panel.detail}
          </p>
        </div>
        <div hidden={mode !== "message"}>
          <MessageAnalyzer
            clearSignal={clearSignal}
            onStart={clearScan}
            onChecked={showMessage}
          />
        </div>
        <div hidden={mode !== "link"}>
          <UrlScanner
            clearSignal={clearSignal}
            onStart={clearScan}
            onChecked={showLink}
          />
        </div>
        <div hidden={mode !== "screenshot"}>
          <ScreenshotAnalyzer
            clearSignal={clearSignal}
            onStart={clearScan}
            onChecked={showScreenshot}
          />
        </div>
      </section>

      <section className="lg:sticky lg:top-8">
        {scan ? (
          <AnalysisResult scan={scan} />
        ) : (
          <div className="flex min-h-64 flex-col justify-center gap-2 rounded-3xl border border-dashed border-zinc-300 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold">No result yet</h2>
            <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Check a message, a link, or a screenshot. The risk, evidence,
              explanation, and safe next steps show up here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
