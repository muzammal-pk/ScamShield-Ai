import type { MessageAnalysis, RiskLevel } from "@/lib/message-analysis";
import type { ReplyLanguage } from "@/lib/reply-language";
import type { UrlReputation } from "@/lib/url-input";

const RISK_LABEL: Record<ReplyLanguage, Record<RiskLevel, string>> = {
  en: { low: "Low risk", medium: "Medium risk", high: "High risk" },
  ur: { low: "کم خطرہ", medium: "درمیانہ خطرہ", high: "زیادہ خطرہ" },
};

const SECTION: Record<
  ReplyLanguage,
  { result: string; risk: string; evidence: string; why: string; steps: string }
> = {
  en: {
    result: "Result",
    risk: "Risk",
    evidence: "Evidence",
    why: "Explanation",
    steps: "Safe next steps",
  },
  ur: {
    result: "نتیجہ",
    risk: "خطرہ",
    evidence: "ثبوت",
    why: "وضاحت",
    steps: "محفوظ اگلے اقدامات",
  },
};

const RISK_STYLE: Record<RiskLevel, string> = {
  low: "border-emerald-600 text-emerald-800 dark:text-emerald-300",
  medium: "border-amber-600 text-amber-800 dark:text-amber-300",
  high: "border-red-600 text-red-800 dark:text-red-300",
};

export type ScanResult =
  | {
      kind: "message";
      message: string;
      analysis: MessageAnalysis;
      language: ReplyLanguage;
    }
  | {
      kind: "link";
      url: string;
      evidence: UrlReputation;
      analysis: MessageAnalysis;
      language: ReplyLanguage;
    }
  | {
      kind: "screenshot";
      name: string;
      previewUrl: string;
      analysis: MessageAnalysis;
      language: ReplyLanguage;
    };

export function AnalysisResult({ scan }: { scan: ScanResult }) {
  const { analysis } = scan;
  const copy = SECTION[scan.language];
  const rtl = scan.language === "ur";

  return (
    <section
      id="scan-result"
      aria-labelledby="scan-result-title"
      dir={rtl ? "rtl" : "ltr"}
      className={`flex h-full flex-col gap-5 rounded-3xl border border-t-4 bg-white p-5 shadow-sm dark:bg-zinc-900 ${
        analysis.riskLevel === "high"
          ? "border-rose-200 border-t-rose-500 dark:border-rose-900"
          : analysis.riskLevel === "medium"
            ? "border-amber-200 border-t-amber-500 dark:border-amber-900"
            : "border-emerald-200 border-t-emerald-500 dark:border-emerald-900"
      }`}
    >
      <h2 id="scan-result-title" className="text-lg font-semibold">
        {copy.result}
      </h2>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">{copy.risk}</h3>
        <p
          className={`w-fit rounded-full border px-4 py-1.5 text-base font-medium ${RISK_STYLE[analysis.riskLevel]}`}
        >
          {RISK_LABEL[scan.language][analysis.riskLevel]}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">{copy.evidence}</h3>
        {scan.kind === "message" ? (
          <p className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg bg-zinc-50 px-3 py-2 text-sm leading-6 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
            {scan.message}
          </p>
        ) : null}
        {scan.kind === "link" ? (
          <div className="flex flex-col gap-2 text-sm leading-6 text-zinc-800 dark:text-zinc-200">
            <p className="break-all">{scan.url}</p>
            <p>
              VirusTotal engines: {scan.evidence.malicious} malicious,{" "}
              {scan.evidence.suspicious} suspicious, {scan.evidence.harmless}{" "}
              harmless, {scan.evidence.undetected} undetected.
              {scan.evidence.pending ? " This scan is still running." : ""}
            </p>
          </div>
        ) : null}
        {scan.kind === "screenshot" ? (
          <div className="flex flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={scan.previewUrl}
              alt="Uploaded screenshot"
              className="max-h-48 w-auto max-w-full rounded-lg"
            />
            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              {scan.name}
            </p>
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">{copy.why}</h3>
        <p className="text-base leading-7">{analysis.why}</p>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">{copy.steps}</h3>
        <ol className="list-decimal space-y-1 pl-5 text-base leading-7">
          {analysis.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
