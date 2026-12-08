import { courses, startPoints, storeById } from "./data";
import type { Course, Duration, Recommendation, StartPointCode, Style } from "./types";

const DAY = 86_400_000;

function daysSince(date: string, now: Date) {
  return Math.floor((now.getTime() - new Date(`${date}T00:00:00Z`).getTime()) / DAY);
}

function isFresh(course: Course, now: Date) {
  if (daysSince(course.verifiedAt, now) > 60) return false;
  return course.stopIds.every((id) => {
    const store = storeById.get(id);
    return store?.status === "verified" && daysSince(store.verifiedAt, now) <= 60;
  });
}

function overlapRatio(a: Course, b: Course) {
  const shared = a.stopIds.filter((id) => b.stopIds.includes(id)).length;
  return shared / Math.min(a.stopIds.length, b.stopIds.length);
}

function scoreCourse(course: Course, duration: Duration, selectedStyles: Style[], now: Date) {
  const matches = selectedStyles.filter((style) => course.styleTags.includes(style));
  const styleScore = (matches.length / selectedStyles.length) * 50;
  const durationScore = Math.max(0, 20 - (Math.abs(duration - course.estimatedTotalMinutes) / duration) * 20);
  const editorScore = (course.editorScore / 100) * 15;
  const age = daysSince(course.verifiedAt, now);
  const freshnessScore = age <= 30 ? 10 : 5;
  const categories = new Set(course.stopIds.map((id) => storeById.get(id)?.category));
  const varietyScore = categories.size >= 3 ? 5 : 0;
  return styleScore + durationScore + editorScore + freshnessScore + varietyScore;
}

function reason(course: Course, selectedStyles: Style[]) {
  const matches = selectedStyles.filter((style) => course.styleTags.includes(style));
  const label = matches.length ? matches.join("·") : course.styleTags.join("·");
  return `${label} 매장 ${course.stopIds.length}곳을 ${course.estimatedTotalMinutes}분 안에 둘러보는 ${startPoints[course.startPoint].name} 출발 코스`;
}

export function recommendCourses(
  start: StartPointCode,
  duration: Duration,
  selectedStyles: Style[],
  now = new Date(),
): { items: Recommendation[]; fallback?: Recommendation } {
  const base = courses.filter(
    (course) =>
      course.status === "published" &&
      course.startPoint === start &&
      course.estimatedTotalMinutes <= duration &&
      isFresh(course, now),
  );
  const eligible = base
    .filter((course) => selectedStyles.some((style) => course.styleTags.includes(style)))
    .map((course) => ({ course, score: scoreCourse(course, duration, selectedStyles, now), reason: reason(course, selectedStyles) }))
    .sort((a, b) => b.score - a.score || b.course.editorScore - a.course.editorScore || a.course.slug.localeCompare(b.course.slug));

  const items: Recommendation[] = [];
  for (const candidate of eligible) {
    if (items.every((item) => overlapRatio(item.course, candidate.course) < 0.6)) items.push(candidate);
    if (items.length === 3) break;
  }
  if (items.length) return { items };

  const fallbackCourse = [...base].sort(
    (a, b) =>
      scoreCourse(b, duration, b.styleTags, now) - scoreCourse(a, duration, a.styleTags, now) ||
      b.editorScore - a.editorScore ||
      a.slug.localeCompare(b.slug),
  )[0];
  return {
    items: [],
    fallback: fallbackCourse
      ? {
          course: fallbackCourse,
          score: scoreCourse(fallbackCourse, duration, fallbackCourse.styleTags, now),
          reason: reason(fallbackCourse, fallbackCourse.styleTags),
        }
      : undefined,
  };
}
