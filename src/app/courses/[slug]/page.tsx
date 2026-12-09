import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseMap } from "@/components/CourseMap";
import { DetailActions } from "@/components/DetailActions";
import { Header } from "@/components/Header";
import { courseBySlug, startPoints, storeById } from "@/lib/data";
import { getKakaoJavascriptAppKey } from "@/lib/kakao";
import { parseCourseParams } from "@/lib/params";

export async function generateStaticParams() {
  return [...courseBySlug.keys()].map((slug) => ({ slug }));
}

export default async function CourseDetailPage({ params, searchParams }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const rawSearch = await searchParams;
  const course = courseBySlug.get(slug);
  if (!course) notFound();
  const stops = course.stopIds.map((id) => storeById.get(id)).filter((store) => store !== undefined);
  const firstStop = stops[0];
  const kakaoDirections = `https://map.kakao.com/link/to/${encodeURIComponent(firstStop.name)},${firstStop.lat},${firstStop.lng}`;
  const { apiKey, fingerprint } = await getKakaoJavascriptAppKey();
  const previous = parseCourseParams({
    start: typeof rawSearch.start === "string" ? rawSearch.start : undefined,
    duration: typeof rawSearch.duration === "string" ? rawSearch.duration : undefined,
    styles: typeof rawSearch.styles === "string" ? rawSearch.styles : undefined,
  });
  const backHref = previous
    ? `/courses?start=${previous.start}&duration=${previous.duration}&styles=${previous.styles.join(",")}`
    : "/";

  return (
    <>
      <Header />
      <main className="detailPage">
        <Link href={backHref} className="backLink">← 다른 코스 보기</Link>
        <section className="detailHero">
          <div>
            <p className="eyebrow">{course.styleTags.join(" · ")}</p>
            <h1>{course.title}</h1>
            <p>{course.summary}</p>
          </div>
          <div className="detailNumber">{stops.length.toString().padStart(2, "0")}<small>STOPS</small></div>
        </section>
        <section className="editorNote">
          <span>EDITOR&apos;S NOTE</span>
          <blockquote>“{course.editorNote}”</blockquote>
        </section>
        <div className="detailStats">
          <div><small>출발</small><b>{startPoints[course.startPoint].name}</b></div>
          <div><small>예상 시간</small><b>{course.estimatedTotalMinutes}분</b></div>
          <div><small>도보</small><b>{course.estimatedWalkMinutes}분</b></div>
        </div>
        <section className="mapSection">
          <div className="sectionHeading"><div><p className="eyebrow">ROUTE MAP</p><h2>한눈에 보는 동선</h2></div><span>번호 순서대로 걸어보세요</span></div>
          <CourseMap stores={stops} apiKey={apiKey} keyFingerprint={fingerprint} />
          <p className="mapPolicy">매장 좌표는 자체 큐레이션 데이터입니다. 경로 API 응답은 저장하지 않습니다.</p>
        </section>
        <section className="stopsSection">
          <div className="sectionHeading"><div><p className="eyebrow">THE STOPS</p><h2>오늘 들를 곳</h2></div></div>
          <ol className="stopList">
            {stops.map((store, index) => (
              <li key={store.id}>
                <span className="stopNumber">{String(index + 1).padStart(2, "0")}</span>
                <div className="stopContent">
                  <div className="tagRow"><span>{store.category}</span>{store.styleTags.slice(1).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <h3>{store.name}</h3>
                  <p>{store.shortDescription}</p>
                  <dl>
                    <div><dt>머무는 시간</dt><dd>약 {store.dwellMinutes}분</dd></div>
                    <div><dt>주소</dt><dd>{store.address}</dd></div>
                    <div><dt>영업시간</dt><dd>{store.hours}</dd></div>
                  </dl>
                  <p className="hoursNotice">운영 정보는 변경될 수 있으니 방문 전 공식 채널에서 확인하세요.</p>
                  <div className="storeLinks">
                    <a href={store.officialUrl} target="_blank" rel="noreferrer">공식 채널 ↗</a>
                    <a href={store.kakaoPlaceUrl} target="_blank" rel="noreferrer">카카오맵 상세 ↗</a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <DetailActions kakaoUrl={kakaoDirections} />
        <div className="reportLink">정보가 달라졌나요? <a href="mailto:hello@example.com?subject=성수 코스 정보 수정 제보">정보 수정 제보</a></div>
      </main>
    </>
  );
}
