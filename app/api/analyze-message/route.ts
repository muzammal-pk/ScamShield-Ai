import { analysisFailureResponse } from "@/lib/analysis-error";
import { analyzeMessage } from "@/lib/gemini-message";
import { readMessage } from "@/lib/message-analysis";
import { readReplyLanguage } from "@/lib/reply-language";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Send a JSON object with a message string." },
      { status: 400 },
    );
  }

  const input = readMessage(body);
  if ("error" in input) {
    return Response.json({ error: input.error }, { status: 400 });
  }

  try {
    const analysis = await analyzeMessage(
      input.message,
      readReplyLanguage(body),
    );
    return Response.json(analysis);
  } catch (error) {
    return analysisFailureResponse(
      error,
      "analyze-message failed",
      "The message check failed. Try again.",
    );
  }
}
