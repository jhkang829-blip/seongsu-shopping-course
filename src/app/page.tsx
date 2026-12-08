import { Suspense } from "react";
import { Header } from "@/components/Header";
import { PreferenceForm } from "@/components/PreferenceForm";

export default function Home() {
  return (
    <>
      <Header />
      <main className="homePage">
        <section className="hero">
          <div className="heroCopy">
            <p className="eyebrow">CURATED SHOPPING WALKS · SEONGSU</p>
            <h1>성수에서<br />취향대로 걷는<br /><em>쇼핑 코스</em></h1>
            <p className="heroDescription">동네를 잘 아는 편집자가 직접 고른 숍을<br />당신의 취향과 시간에 맞춰 연결합니다.</p>
          </div>
          <div className="heroArt" aria-hidden="true">
            <div className="orbit one" /><div className="orbit two" />
            <span className="artLabel">WALK<br />YOUR<br />TASTE</span>
            <span className="artNumber">37°32&apos;N</span>
          </div>
        </section>
        <section className="formSection">
          <div className="sectionIntro"><span>MAKE YOUR ROUTE</span><p>세 가지만 알려주세요.</p></div>
          <Suspense fallback={<p>선택지를 준비하고 있어요.</p>}><PreferenceForm /></Suspense>
        </section>
        <section className="promise">
          <span>01</span><p>직접 고른<br /><b>21개 숍</b></p>
          <span>02</span><p>검증된<br /><b>6개 코스</b></p>
          <span>03</span><p>로그인 없이<br /><b>바로 출발</b></p>
        </section>
      </main>
      <footer>© 2026 SEONGSU COURSE <span>천천히, 취향대로.</span></footer>
    </>
  );
}
