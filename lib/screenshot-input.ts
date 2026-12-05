export const MAX_SCREENSHOT_BYTES = 4 * 1024 * 1024;

export type ScreenshotImage = {
  mimeType: "image/png" | "image/jpeg" | "image/webp";
  base64: string;
};

export function readScreenshot(
  bytes: Uint8Array,
): ScreenshotImage | { error: string } {
  if (bytes.length === 0) {
    return { error: "Choose a screenshot to check." };
  }
  if (bytes.length > MAX_SCREENSHOT_BYTES) {
    return { error: "That screenshot is too large. Keep it under 4 MB." };
  }

  const mimeType = imageType(bytes);
  if (!mimeType) {
    return { error: "Use a PNG, JPEG, or WebP screenshot." };
  }

  return {
    mimeType,
    base64: Buffer.from(bytes).toString("base64"),
  };
}

function imageType(
  bytes: Uint8Array,
): ScreenshotImage["mimeType"] | null {
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47])) {
    return "image/png";
  }
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) {
    return "image/jpeg";
  }
  if (
    bytes.length >= 12 &&
    startsWith(bytes, [0x52, 0x49, 0x46, 0x46]) &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

function startsWith(bytes: Uint8Array, prefix: number[]): boolean {
  if (bytes.length < prefix.length) {
    return false;
  }
  return prefix.every((value, index) => bytes[index] === value);
}
