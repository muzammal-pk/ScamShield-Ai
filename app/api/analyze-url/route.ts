import { AnalysisError } from "@/lib/analysis-error";
import { explainUrlReputation } from "@/lib/gemini-message";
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
    const analysis = await explainUrlReputation(input.url, reputation);
    return Response.json({
      url: input.url,
      evidence: reputation,
      ...analysis,
    });
  } catch (error) {
    if (error instanceof AnalysisError) {
      return Response.json({ error: error.message }, { status: error.status });
    }
    console.error("analyze-url failed");
    return Response.json(
      { error: "The link check failed. Try again." },
      { status: 502 },
    );
  }
}
