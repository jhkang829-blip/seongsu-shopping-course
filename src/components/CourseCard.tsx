import Link from "next/link";
import { storeById } from "@/lib/data";
import type { Recommendation } from "@/lib/types";

export function CourseCard({ item, fallback = false, query = "" }: { item: Recommendation; fallback?: boolean; query?: string }) {
  const { course } = item;
  const categories = course.stopIds.map((id) => storeById.get(id)?.category).filter(Boolean);
  return (
    <Link href={`/courses/${course.slug}${query}`} className="courseCard">
      <div className={`courseVisual visual-${course.id.at(-1)}`} aria-hidden="true">
        <span>{fallback ? "CLOSEST MATCH" : "EDITOR'S PICK"}</span>
        <strong>{course.stopIds.length.toString().padStart(2, "0")}</strong>
        <div className="visualLine" />
      </div>
      <div className="courseBody">
        <div className="eyebrow">{course.styleTags.join(" · ")}</div>
        <h2>{course.title}</h2>
        <p>{course.summary}</p>
        <div className="statRow">
          <span>{course.stopIds.length}개 매장</span>
          <span>총 {course.estimatedTotalMinutes}분</span>
          <span>도보 {course.estimatedWalkMinutes}분</span>
        </div>
        <div className="tagRow">{[...new Set(categories)].map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="reason"><b>추천 이유</b>{item.reason}</div>
        <span className="cardAction">코스 보기 <b>↗</b></span>
      </div>
    </Link>
  );
}
