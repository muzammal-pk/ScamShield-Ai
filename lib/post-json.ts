type Posted = { data: unknown } | { error: string };

function errorMessage(data: unknown, fallback: string): string {
  if (
    data !== null &&
    typeof data === "object" &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }
  return fallback;
}

async function readResponse(
  response: Response,
  failed: string,
): Promise<Posted> {
  const data: unknown = await response.json();
  if (!response.ok) {
    return { error: errorMessage(data, failed) };
  }
  return { data };
}

export async function postJson(
  path: string,
  body: unknown,
  messages: { failed: string; unreachable: string },
): Promise<Posted> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await readResponse(response, messages.failed);
  } catch {
    return { error: messages.unreachable };
  }
}

export async function postForm(
  path: string,
  body: FormData,
  messages: { failed: string; unreachable: string },
): Promise<Posted> {
  try {
    const response = await fetch(path, { method: "POST", body });
    return await readResponse(response, messages.failed);
  } catch {
    return { error: messages.unreachable };
  }
}