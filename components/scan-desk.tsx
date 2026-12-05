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
import type { ReplyLanguage } from "@/lib/reply-language";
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
  ["Risk", "Low, medium, or high.", "bg-rose-400"],
  ["Evidence", "The message, the link counts, or the image.", "bg-sky-400"],
  ["Explanation", "Why it looks that way.", "bg-amber-400"],
  ["Safe next steps", "What to do, and what not to do.", "bg-emerald-400"],
] as const;

const SELECTED: Record<CheckId, string> = {
  message: "bg-sky-300 text-slate-950",
  link: "bg-emerald-300 text-slate-950",
  screenshot: "bg-fuchsia-300 text-slate-950",
};

function scanTitle(item: ScanResult): string {
  if (item.kind === "message") {
    return item.message.slice(0, 48);
  }
  if (item.kind === "link") {
    return item.url;
  }
  return item.name;
}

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
  const [language, setLanguage] = useState<ReplyLanguage>("en");
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [clearSignal, setClearSignal] = useState(0);
  const panel = PANEL_COPY[mode];

  function remember(next: ScanResult) {
    setScan(next);
    setHistory((items) => {
      const kept = [next, ...items].slice(0, 5);
      for (const item of items) {
        if (item.kind === "screenshot" && !kept.includes(item)) {
          URL.revokeObjectURL(item.previewUrl);
        }
      }
      return kept;
    });
  }

  function clearScan() {
    setScan(null);
    setClearSignal((current) => current + 1);
  }

  function showMessage(message: string, analysis: MessageAnalysis) {
    remember({ kind: "message", message, analysis, language });
  }

  function showLink(
    url: string,
    evidence: UrlReputation,
    analysis: MessageAnalysis,
  ) {
    remember({ kind: "link", url, evidence, analysis, language });
  }

  function showScreenshot(
    name: string,
    previewUrl: string,
    analysis: MessageAnalysis,
  ) {
    remember({ kind: "screenshot", name, previewUrl, analysis, language });
  }

  return (
    <div className="flex min-h-full w-full flex-col lg:min-h-screen lg:flex-row">
      <aside className="flex flex-col gap-8 bg-gradient-to-b from-indigo-950 via-violet-900 to-fuchsia-900 px-5 py-6 text-white lg:w-72 lg:shrink-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-slate-950">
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
                  selected ? SELECTED[check.id] : "text-zinc-100 hover:bg-white/10"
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
        {history.length > 0 ? (
          <div className="flex flex-col gap-2 lg:mt-auto">
            <p className="text-xs font-medium tracking-wide text-fuchsia-200 uppercase">
              This session
            </p>
            {history.map((item, index) => (
              <button
                key={`${item.kind}-${index}`}
                type="button"
                onClick={() => setScan(item)}
                className="truncate rounded-xl bg-white/10 px-3 py-2 text-left text-sm text-white hover:bg-white/20"
              >
                {scanTitle(item)}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs leading-5 text-fuchsia-100/80 lg:mt-auto">
            One check at a time. A link is never opened. This session list
            clears when you refresh.
          </p>
        )}
      </aside>

      <div className="flex flex-1 flex-col gap-4 bg-gradient-to-br from-sky-50 via-white to-fuchsia-50 p-4 dark:from-slate-950 dark:via-indigo-950 dark:to-fuchsia-950 lg:p-6">
        <header className="flex flex-col gap-3 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
          <p className="text-xs font-medium tracking-wide text-fuchsia-700 uppercase dark:text-fuchsia-300">
            New check
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">{panel.title}</h1>
          <p className="max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {panel.detail}
          </p>
          </div>
          <div className="flex w-fit rounded-full bg-white p-1 shadow-sm dark:bg-white/10">
            <button
              type="button"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                language === "en"
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 dark:text-zinc-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              aria-pressed={language === "ur"}
              onClick={() => setLanguage("ur")}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                language === "ur"
                  ? "bg-fuchsia-600 text-white"
                  : "text-zinc-600 dark:text-zinc-200"
              }`}
            >
              اردو
            </button>
          </div>
        </header>

        <div className="grid flex-1 gap-4 lg:grid-cols-2">
          <section className="flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/10">
            <div hidden={mode !== "message"}>
              <MessageAnalyzer
                language={language}
                clearSignal={clearSignal}
                onStart={clearScan}
                onChecked={showMessage}
              />
            </div>
            <div hidden={mode !== "link"}>
              <UrlScanner
                language={language}
                clearSignal={clearSignal}
                onStart={clearScan}
                onChecked={showLink}
              />
            </div>
            <div hidden={mode !== "screenshot"}>
              <ScreenshotAnalyzer
                language={language}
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
              <div className="flex h-full flex-col gap-5 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/10">
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-semibold">Result</h2>
                  <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Run a check and the answer fills this panel.
                  </p>
                </div>
                <ol className="flex flex-col gap-3">
                  {RESULT_PARTS.map(([name, detail, chip], index) => (
                    <li key={name} className="flex gap-3">
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold text-slate-950 ${chip}`}
                      >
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
