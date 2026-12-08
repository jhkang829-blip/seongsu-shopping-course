import { describe, expect, it } from "vitest";
import { recommendCourses } from "./recommend";

const now = new Date("2026-12-08T00:00:00Z");

describe("recommendCourses", () => {
  it("filters by start point, duration and style", () => {
    const result = recommendCourses("seongsu", 90, ["designer"], now);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].course.slug).toBe("seongsu-new-wave");
  });

  it("returns deterministic score ordering", () => {
    const first = recommendCourses("seongsu", 300, ["designer", "vintage"], now);
    const second = recommendCourses("seongsu", 300, ["designer", "vintage"], now);
    expect(first.items.map((item) => item.course.slug)).toEqual(second.items.map((item) => item.course.slug));
    expect(first.items.map((item) => item.score)).toEqual([...first.items.map((item) => item.score)].sort((a, b) => b - a));
  });

  it("returns a style-free fallback when there is no match", () => {
    const result = recommendCourses("seoul_forest", 90, ["street"], now);
    expect(result.items).toHaveLength(0);
    expect(result.fallback?.course.slug).toBe("forest-vintage");
  });

  it("excludes courses and stores older than 60 days", () => {
    const result = recommendCourses("seongsu", 300, ["designer"], new Date("2027-03-01T00:00:00Z"));
    expect(result.items).toHaveLength(0);
    expect(result.fallback).toBeUndefined();
  });
});
