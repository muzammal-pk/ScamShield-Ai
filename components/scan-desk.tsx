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

const RESULT_PARTS = [
  ["Risk", "Low, medium, or high."],
  ["Evidence", "The message, the link counts, or the image."],
  ["Explanation", "Why it looks that way."],
  ["Safe next steps", "What to do, and what not to do."],
] as const;

function ShieldMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M12 2.5 4.5 5.4v6.2c0 4.6 3.1 8.8 7.5 9.9 4.4-1.1 7.5-5.3 7.5-9.9V5.4L12 2.5Zm0 2.2 5.5 2.1v4.8c0 3.5-2.3 6.8-5.5 7.8-3.2-1-5.5-4.3-5.5-7.8V6.8L12 4.7Z"
      />
    </svg>
  );
}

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
    <div className="flex min-h-full w-full flex-col lg:min-h-screen lg:flex-row">
      <aside className="flex flex-col gap-8 bg-zinc-950 px-5 py-6 text-white lg:w-72 lg:shrink-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-zinc-950">
              <ShieldMark />
            </span>
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                ScamShield AI
              </p>
              <p className="text-base font-semibold">Stay protected</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-zinc-400">
            Detect the threat. Understand the risk.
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
                className={`rounded-2xl px-4 py-3 text-left ${
                  selected
                    ? "bg-white text-zinc-950"
                    : "text-zinc-200 hover:bg-white/10"
                }`}
              >
                <span className="block text-sm font-semibold">{check.label}</span>
                <span
                  className={`mt-1 block text-sm ${
                    selected ? "text-zinc-600" : "text-zinc-400"
                  }`}
                >
                  {check.hint}
                </span>
              </button>
            );
          })}
        </nav>
        <p className="text-xs leading-5 text-zinc-500 lg:mt-auto">
          One check at a time. A link is never opened.
        </p>
      </aside>

      <div className="flex flex-1 flex-col gap-4 bg-zinc-100 p-4 dark:bg-zinc-950 lg:p-6">
        <header className="flex flex-col gap-1 px-1">
          <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            New check
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">{panel.title}</h1>
          <p className="max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {panel.detail}
          </p>
        </header>

        <div className="grid flex-1 gap-4 lg:grid-cols-2">
          <section className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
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

          <section className="min-h-80">
            {scan ? (
              <AnalysisResult scan={scan} />
            ) : (
              <div className="flex h-full flex-col gap-5 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-semibold">Result</h2>
                  <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Run a check and the answer fills this panel.
                  </p>
                </div>
                <ol className="flex flex-col gap-3">
                  {RESULT_PARTS.map(([name, detail], index) => (
                    <li key={name} className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{name}</span>
                        <span className="block text-sm leading-6 text-zinc-500">
                          {detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
