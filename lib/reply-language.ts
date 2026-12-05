export type ReplyLanguage = "en" | "ur";

export const URDU_REPLY =
  "Write why and nextSteps in Urdu, in plain everyday words. Keep riskLevel exactly low, medium, or high.";

export function readReplyLanguage(source: unknown): ReplyLanguage {
  const value =
    source !== null && typeof source === "object" && "language" in source
      ? (source as { language?: unknown }).language
      : source;
  return value === "ur" ? "ur" : "en";
}
