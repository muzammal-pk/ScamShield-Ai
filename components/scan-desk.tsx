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

export function ScanDesk() {
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [clearSignal, setClearSignal] = useState(0);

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
    <div className="flex flex-col gap-8">
      <MessageAnalyzer
        clearSignal={clearSignal}
        onStart={clearScan}
        onChecked={showMessage}
      />
      <UrlScanner
        clearSignal={clearSignal}
        onStart={clearScan}
        onChecked={showLink}
      />
      <ScreenshotAnalyzer
        clearSignal={clearSignal}
        onStart={clearScan}
        onChecked={showScreenshot}
      />
      {scan ? <AnalysisResult scan={scan} /> : null}
    </div>
  );
}
