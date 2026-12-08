import { NextResponse } from "next/server";
import { courseBySlug, storeById } from "@/lib/data";

export async function GET(_request: Request, { params }: RouteContext<"/api/courses/[slug]">) {
  const { slug } = await params;
  const course = courseBySlug.get(slug);
  if (!course) return NextResponse.json({ error: "코스를 찾을 수 없습니다." }, { status: 404 });
  return NextResponse.json({
    ...course,
    stops: course.stopIds.map((id) => storeById.get(id)),
  });
}
