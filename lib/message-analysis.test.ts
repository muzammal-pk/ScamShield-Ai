import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAX_MESSAGE_LENGTH,
  parseAnalysis,
  readMessage,
} from "./message-analysis.ts";

describe("readMessage", () => {
  it("rejects a body that is not an object", () => {
    assert.deepEqual(readMessage(null), {
      error: "Send a JSON object with a message string.",
    });
  });

  it("rejects a missing message", () => {
    assert.deepEqual(readMessage({}), {
      error: "Message must be a string.",
    });
  });

  it("rejects a blank message", () => {
    assert.deepEqual(readMessage({ message: "   " }), {
      error: "Paste a message to check.",
    });
  });

  it("rejects a message over the limit", () => {
    const message = "a".repeat(MAX_MESSAGE_LENGTH + 1);
    assert.deepEqual(readMessage({ message }), {
      error: `Message is too long. Keep it under ${MAX_MESSAGE_LENGTH} characters.`,
    });
  });

  it("returns the trimmed message", () => {
    assert.deepEqual(readMessage({ message: "  hello  " }), {
      message: "hello",
    });
  });
});

describe("parseAnalysis", () => {
  it("accepts a complete analysis", () => {
    assert.deepEqual(
      parseAnalysis({
        riskLevel: "high",
        why: "It asks for a code.",
        nextSteps: [" Do not share the code. ", ""],
      }),
      {
        riskLevel: "high",
        why: "It asks for a code.",
        nextSteps: ["Do not share the code."],
      },
    );
  });

  it("rejects an unknown risk level", () => {
    assert.equal(
      parseAnalysis({
        riskLevel: "critical",
        why: "Because.",
        nextSteps: ["Stop."],
      }),
      null,
    );
  });

  it("rejects an analysis with no usable next steps", () => {
    assert.equal(
      parseAnalysis({
        riskLevel: "low",
        why: "Looks ordinary.",
        nextSteps: ["  "],
      }),
      null,
    );
  });
});
