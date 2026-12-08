import { NextRequest, NextResponse } from "next/server";
import { courses, storeById } from "@/lib/data";

const requestLog = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const LIMIT = 10;

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "anonymous";
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ error: "잠시 후 다시 시도해 주세요." }, { status: 429 });
  }
  requestLog.set(ip, [...recent, now]);

  const courseId = request.nextUrl.searchParams.get("courseId");
  const course = courses.find((item) => item.id === courseId);
  if (!course) return NextResponse.json({ error: "코스를 찾을 수 없습니다." }, { status: 404 });

  const fallbackPath = course.stopIds
    .map((id) => storeById.get(id))
    .filter((store) => store !== undefined)
    .map(({ lat, lng }) => ({ lat, lng }));

  if (!process.env.KAKAO_MAP_REST_API_KEY) {
    return NextResponse.json(
      { error: "경로 서비스를 사용할 수 없어 직선 경로를 표시합니다.", fallbackPath },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Kakao route data must only be held for the active response/session. A production
  // transport can be connected here after the app and allowed IP are configured.
  return NextResponse.json(
    { error: "도보 경로 연동이 아직 활성화되지 않았습니다.", fallbackPath },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}
