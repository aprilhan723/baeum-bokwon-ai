import { demoAnalyses } from "@/lib/demo-data";
import type { DemoApiResponse } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const response: DemoApiResponse = {
      ok: false,
      error: "요청 형식을 확인해 주세요.",
    };
    return Response.json(response, { status: 400 });
  }

  const sampleId =
    typeof body === "object" &&
    body !== null &&
    "sampleId" in body &&
    typeof body.sampleId === "string"
      ? body.sampleId
      : "";

  const analysis = demoAnalyses[sampleId];

  if (!analysis) {
    const response: DemoApiResponse = {
      ok: false,
      error: "지원하는 샘플을 선택해 주세요.",
    };
    return Response.json(response, { status: 404 });
  }

  const response: DemoApiResponse = { ok: true, analysis };
  return Response.json(response, {
    headers: { "Cache-Control": "no-store" },
  });
}
