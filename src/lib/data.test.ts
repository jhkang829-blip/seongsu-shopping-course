import { describe, expect, it } from "vitest";
import { courseBySlug, storeById } from "./data";

describe("curated store data", () => {
  it("includes the verified SUNLOVE store in the street course", () => {
    const store = storeById.get("sunlove-links-seongsu");
    const course = courseBySlug.get("seongsu-street-loop");

    expect(store).toMatchObject({
      name: "썬러브 링크스 성수",
      address: "서울 성동구 연무장18길 14 1층, 지하1층",
      shortDescription: "20대가 선호할 만한 스트릿 패션 제품을 판매",
      lat: 37.53942,
      lng: 127.061813,
    });
    expect(course?.stopIds).toContain(store?.id);
  });
});
