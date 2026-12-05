import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readEngineStats, readUrl, urlId } from "./url-input.ts";

describe("readUrl", () => {
  it("rejects a body that is not an object", () => {
    assert.deepEqual(readUrl(null), {
      error: "Send a JSON object with a url string.",
    });
  });

  it("rejects a blank link", () => {
    assert.deepEqual(readUrl({ url: "  " }), {
      error: "Paste a link to check.",
    });
  });

  it("rejects a javascript link", () => {
    assert.deepEqual(readUrl({ url: "javascript:alert(1)" }), {
      error: "Only http and https links can be checked.",
    });
  });

  it("adds https when the scheme is missing", () => {
    assert.deepEqual(readUrl({ url: "example.com/path" }), {
      url: "https://example.com/path",
    });
  });

  it("keeps an https link", () => {
    assert.deepEqual(readUrl({ url: "https://example.com/" }), {
      url: "https://example.com/",
    });
  });
});

describe("urlId", () => {
  it("uses unpadded base64url", () => {
    assert.equal(
      urlId("https://example.com/"),
      Buffer.from("https://example.com/", "utf8").toString("base64url"),
    );
  });
});

describe("readEngineStats", () => {
  it("reads the four engine counts", () => {
    assert.deepEqual(
      readEngineStats({
        malicious: 2,
        suspicious: 1,
        harmless: 60,
        undetected: 10,
        timeout: 1,
      }),
      {
        malicious: 2,
        suspicious: 1,
        harmless: 60,
        undetected: 10,
      },
    );
  });

  it("rejects a missing stats object", () => {
    assert.equal(readEngineStats(null), null);
  });
});
