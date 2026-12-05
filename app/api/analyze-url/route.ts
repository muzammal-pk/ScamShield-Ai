import { analysisFailureResponse } from "@/lib/analysis-error";
import { explainUrlReputation } from "@/lib/gemini-message";
import { readReplyLanguage } from "@/lib/reply-language";
import { lookupUrl, readUrl } from "@/lib/url-check";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Send a JSON object with a url string." },
      { status: 400 },
    );
  }

  const input = readUrl(body);
  if ("error" in input) {
    return Response.json({ error: input.error }, { status: 400 });
  }

  try {
    const reputation = await lookupUrl(input.url);
    const analysis = await explainUrlReputation(
      input.url,
      reputation,
      readReplyLanguage(body),
    );
    return Response.json({
      url: input.url,
      evidence: reputation,
      ...analysis,
    });
  } catch (error) {
    return analysisFailureResponse(
      error,
      "analyze-url failed",
      "The link check failed. Try again.",
    );
  }
}
