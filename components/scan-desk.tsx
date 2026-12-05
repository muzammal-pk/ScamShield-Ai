"use client";

import { useState } from "react";
import {
  AnalysisResult,
  type ScanResult,
} from "@/components/analysis-result";
import { MessageAnalyzer } from "@/components/message-analyzer";
import { UrlScanner } from "@/components/url-scanner";
import type { MessageAnalysis } from "@/lib/message-analysis";
import type { UrlReputation } from "@/lib/url-input";

export function ScanDesk() {
  const [scan, setScan] = useState<ScanResult | null>(null);
  const [clearSignal, setClearSignal] = useState(0);

  function clearScan() {
    setScan(null);
    setClearSignal((current) => current + 1);
  }

  function showMessage(message: string, analysis: MessageAnalysis) {
    setScan({ kind: "message", message, analysis });
  }

  function showLink(
    url: string,
    evidence: UrlReputation,
    analysis: MessageAnalysis,
  ) {
    setScan({ kind: "link", url, evidence, analysis });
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
      {scan ? <AnalysisResult scan={scan} /> : null}
    </div>
  );
}
