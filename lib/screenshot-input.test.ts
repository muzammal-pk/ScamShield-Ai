import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAX_SCREENSHOT_BYTES,
  readScreenshot,
} from "./screenshot-input.ts";

describe("readScreenshot", () => {
  it("rejects an empty file", () => {
    const result = readScreenshot(new Uint8Array());
    assert.deepEqual(result, { error: "Choose a screenshot to check." });
  });

  it("rejects a file that is not a screenshot", () => {
    const result = readScreenshot(new TextEncoder().encode("hello"));
    assert.deepEqual(result, { error: "Use a PNG, JPEG, or WebP screenshot." });
  });

  it("rejects a screenshot over 4 MB", () => {
    const bytes = new Uint8Array(MAX_SCREENSHOT_BYTES + 1);
    bytes[0] = 0x89;
    bytes[1] = 0x50;
    bytes[2] = 0x4e;
    bytes[3] = 0x47;
    const result = readScreenshot(bytes);
    assert.deepEqual(result, {
      error: "That screenshot is too large. Keep it under 4 MB.",
    });
  });

  it("accepts a PNG", () => {
    const result = readScreenshot(
      Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]),
    );
    assert.ok(!("error" in result));
    assert.equal(result.mimeType, "image/png");
    assert.equal(result.base64.length > 0, true);
  });

  it("accepts a JPEG", () => {
    const result = readScreenshot(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0]));
    assert.ok(!("error" in result));
    assert.equal(result.mimeType, "image/jpeg");
  });

  it("accepts a WebP", () => {
    const bytes = new Uint8Array(12);
    bytes.set([0x52, 0x49, 0x46, 0x46], 0);
    bytes.set([0x57, 0x45, 0x42, 0x50], 8);
    const result = readScreenshot(bytes);
    assert.ok(!("error" in result));
    assert.equal(result.mimeType, "image/webp");
  });
});
