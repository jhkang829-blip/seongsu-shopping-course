import { NextRequest, NextResponse } from "next/server";
import { parseCourseParams } from "@/lib/params";
import { recommendCourses } from "@/lib/recommend";

export function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const params = parseCourseParams({
    start: search.get("start") ?? undefined,
    duration: search.get("duration") ?? undefined,
    styles: search.get("styles") ?? undefined,
  });
  if (!params) return NextResponse.json({ error: "잘못된 추천 조건입니다." }, { status: 400 });
  return NextResponse.json(recommendCourses(params.start, params.duration, params.styles), {
    headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" },
  });
}
