export async function postJson(
  path: string,
  body: unknown,
  messages: { failed: string; unreachable: string },
): Promise<{ data: unknown } | { error: string }> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data: unknown = await response.json();
    if (!response.ok) {
      const error =
        data !== null &&
        typeof data === "object" &&
        "error" in data &&
        typeof data.error === "string"
          ? data.error
          : messages.failed;
      return { error };
    }
    return { data };
  } catch {
    return { error: messages.unreachable };
  }
}