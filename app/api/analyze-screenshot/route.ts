import { analysisFailureResponse } from "@/lib/analysis-error";
import { analyzeScreenshot } from "@/lib/gemini-message";
import { readReplyLanguage } from "@/lib/reply-language";
import { readScreenshot } from "@/lib/screenshot-input";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Send one screenshot." }, { status: 400 });
  }

  const image = form.get("image");
  if (!(image instanceof File)) {
    return Response.json(
      { error: "Choose a screenshot to check." },
      { status: 400 },
    );
  }

  const input = readScreenshot(new Uint8Array(await image.arrayBuffer()));
  if ("error" in input) {
    return Response.json({ error: input.error }, { status: 400 });
  }

  try {
    const analysis = await analyzeScreenshot(
      input.mimeType,
      input.base64,
      readReplyLanguage(form.get("language")),
    );
    return Response.json(analysis);
  } catch (error) {
    return analysisFailureResponse(
      error,
      "analyze-screenshot failed",
      "The screenshot check failed. Try again.",
    );
  }
}
