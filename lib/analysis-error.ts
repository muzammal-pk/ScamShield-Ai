export class AnalysisError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AnalysisError";
    this.status = status;
  }
}

export function analysisFailureResponse(
  error: unknown,
  logLabel: string,
  fallback: string,
): Response {
  if (error instanceof AnalysisError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error(logLabel);
  return Response.json({ error: fallback }, { status: 502 });
}
