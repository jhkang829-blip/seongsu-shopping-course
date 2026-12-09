import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { CourseMap } from "@/components/CourseMap";
import { Header } from "@/components/Header";
import { storeById } from "@/lib/data";
import { getKakaoJavascriptAppKey } from "@/lib/kakao";
import { durationOptions, parseCourseParams, startOptions, styleOptions } from "@/lib/params";
import { recommendCourses } from "@/lib/recommend";

export default async function CoursesPage({ searchParams }: PageProps<"/courses">) {
  const raw = await searchParams;
  const params = parseCourseParams({
    start: typeof raw.start === "string" ? raw.start : undefined,
    duration: typeof raw.duration === "string" ? raw.duration : undefined,
    styles: typeof raw.styles === "string" ? raw.styles : undefined,
  });
  if (!params) {
    return (
      <>
        <Header />
        <main className="messagePage">
          <p className="eyebrow">INVALID CONDITIONS</p>
          <h1>추천 조건을 다시 확인해 주세요.</h1>
          <p>출발점, 시간, 취향을 모두 선택하면 코스를 추천할 수 있어요.</p>
          <Link className="primaryLink" href="/">조건 선택하기 →</Link>
        </main>
      </>
    );
  }
  const result = recommendCourses(params.start, params.duration, params.styles);
  const startLabel = startOptions.find((option) => option.value === params.start)?.label;
  const durationLabel = durationOptions.find((option) => option.value === params.duration)?.label;
  const styleLabels = params.styles.map((style) => styleOptions.find((option) => option.value === style)?.label).join(" · ");
  const detailQuery = `?start=${params.start}&duration=${params.duration}&styles=${params.styles.join(",")}`;
  const featuredCourse = result.items[0]?.course ?? result.fallback?.course;
  const featuredStores = featuredCourse?.stopIds
    .map((id) => storeById.get(id))
    .filter((store) => store !== undefined) ?? [];
  const { apiKey, fingerprint } = await getKakaoJavascriptAppKey();

  return (
    <>
      <Header />
      <main className="resultsPage">
        <div className="resultsTop">
          <div>
            <p className="eyebrow">YOUR EDITED ROUTES</p>
            <h1>당신을 위한<br />성수 코스</h1>
          </div>
          <Link href={`/?start=${params.start}&duration=${params.duration}&styles=${params.styles.join(",")}`} className="outlineLink">조건 바꾸기</Link>
        </div>
        <div className="conditionBar"><span>⌖ {startLabel}</span><span>◷ {durationLabel}</span><span>✦ {styleLabels}</span></div>
        {featuredCourse && (
          <section className="resultsMapSection">
            <div className="sectionHeading">
              <div><p className="eyebrow">YOUR COURSE MAP</p><h2>{featuredCourse.title}</h2></div>
              <span>마커나 매장 카드를 눌러 정보를 확인하세요</span>
            </div>
            <CourseMap stores={featuredStores} apiKey={apiKey} keyFingerprint={fingerprint} />
          </section>
        )}
        {result.items.length ? (
          <>
            <p className="resultCount"><b>{result.items.length}</b>개의 편집 코스를 찾았어요.</p>
            <div className="courseList">{result.items.map((item) => <CourseCard item={item} query={detailQuery} key={item.course.id} />)}</div>
          </>
        ) : (
          <section className="emptyState">
            <h2>정확히 맞는 코스가 아직 없어요.</h2>
            <p>스타일 조건을 하나 줄이거나 시간을 늘려보세요.</p>
            {result.fallback && <><h3>대신 가장 가까운 코스</h3><CourseCard item={result.fallback} query={detailQuery} fallback /></>}
          </section>
        )}
      </main>
    </>
  );
}
