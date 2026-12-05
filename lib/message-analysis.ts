export const RISK_LEVELS = ["low", "medium", "high"] as const;

export type RiskLevel = (typeof RISK_LEVELS)[number];

export type MessageAnalysis = {
  riskLevel: RiskLevel;
  why: string;
  nextSteps: string[];
};

export const MAX_MESSAGE_LENGTH = 4000;

export function readMessage(
  body: unknown,
): { message: string } | { error: string } {
  if (body === null || typeof body !== "object") {
    return { error: "Send a JSON object with a message string." };
  }

  const message = (body as { message?: unknown }).message;
  if (typeof message !== "string") {
    return { error: "Message must be a string." };
  }

  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return { error: "Paste a message to check." };
  }
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return {
      error: `Message is too long. Keep it under ${MAX_MESSAGE_LENGTH} characters.`,
    };
  }

  return { message: trimmed };
}

export function parseAnalysis(raw: unknown): MessageAnalysis | null {
  if (raw === null || typeof raw !== "object") {
    return null;
  }

  const value = raw as {
    riskLevel?: unknown;
    why?: unknown;
    nextSteps?: unknown;
  };
  if (
    value.riskLevel !== "low" &&
    value.riskLevel !== "medium" &&
    value.riskLevel !== "high"
  ) {
    return null;
  }
  if (typeof value.why !== "string" || value.why.trim().length === 0) {
    return null;
  }
  if (!Array.isArray(value.nextSteps)) {
    return null;
  }

  const nextSteps = value.nextSteps
    .filter((step): step is string => typeof step === "string")
    .map((step) => step.trim())
    .filter((step) => step.length > 0)
    .slice(0, 4);

  if (nextSteps.length === 0) {
    return null;
  }

  return {
    riskLevel: value.riskLevel,
    why: value.why.trim(),
    nextSteps,
  };
}

export function isMessageAnalysis(value: unknown): value is MessageAnalysis {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const result = value as MessageAnalysis;
  return (
    (result.riskLevel === "low" ||
      result.riskLevel === "medium" ||
      result.riskLevel === "high") &&
    typeof result.why === "string" &&
    Array.isArray(result.nextSteps)
  );
}
