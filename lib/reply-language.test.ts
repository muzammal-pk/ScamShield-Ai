import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readReplyLanguage } from "./reply-language.ts";

describe("readReplyLanguage", () => {
  it("uses Urdu when asked", () => {
    assert.equal(readReplyLanguage("ur"), "ur");
    assert.equal(readReplyLanguage({ language: "ur" }), "ur");
  });

  it("stays in English otherwise", () => {
    assert.equal(readReplyLanguage("en"), "en");
    assert.equal(readReplyLanguage({ language: "es" }), "en");
    assert.equal(readReplyLanguage(null), "en");
  });
});
