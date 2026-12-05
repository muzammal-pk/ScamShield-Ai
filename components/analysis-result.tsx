import type { MessageAnalysis, RiskLevel } from "@/lib/message-analysis";

const RISK_LABEL: Record<RiskLevel, string> = {
  low: "Low risk",
  medium: "Medium risk",
  high: "High risk",
};

const RISK_STYLE: Record<RiskLevel, string> = {
  low: "border-emerald-600 text-emerald-800 dark:text-emerald-300",
  medium: "border-amber-600 text-amber-800 dark:text-amber-300",
  high: "border-red-600 text-red-800 dark:text-red-300",
};

export function AnalysisResult({ result }: { result: MessageAnalysis }) {
  return (
    <section aria-live="polite" className="flex flex-col gap-3">
      <p
        className={`w-fit rounded-full border px-3 py-1 text-sm font-medium ${RISK_STYLE[result.riskLevel]}`}
      >
        {RISK_LABEL[result.riskLevel]}
      </p>
      <div>
        <h2 className="text-sm font-medium">Why</h2>
        <p className="mt-1 text-base leading-7">{result.why}</p>
      </div>
      <div>
        <h2 className="text-sm font-medium">Next steps</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-base leading-7">
          {result.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
