import { AnalysisError } from "@/lib/analysis-error";
import { analyzeMessage } from "@/lib/gemini-message";
import { readMessage } from "@/lib/message-analysis";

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
    const analysis = await analyzeMessage(input.message);
    return Response.json(analysis);
  } catch (error) {
    if (error instanceof AnalysisError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("analyze-message failed");
    return Response.json(
      { error: "The message check failed. Try again." },
      { status: 502 },
    );
  }
}
