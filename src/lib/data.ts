import type { Course, StartPointCode, Store, Style } from "./types";

const verifiedAt = "2026-12-01";
const styles: Style[] = ["designer", "vintage", "street", "select", "lifestyle"];
const names = [
  "아카이브 성수", "모노하우스", "프롬더코너", "오브젝트룸", "스튜디오 29",
  "데님 라이브러리", "시티 보이즈", "세컨드 선데이", "포인트오브뷰", "모먼트 마켓",
  "레어 컬렉션", "베이스먼트", "슬로우웨어", "유니온 셀렉트", "플랜트 스튜디오",
  "뉴웨이브", "올드앤뉴", "서울 에디션", "커먼그라운드 숍", "포레스트 캐비닛",
];

const sampleStores: Store[] = names.map((name, index) => {
  const category = styles[index % styles.length];
  const lat = 37.544 + (index % 5) * 0.0014;
  const lng = 127.044 + Math.floor(index / 5) * 0.0017;
  return {
    id: `store-${index + 1}`,
    slug: `store-${index + 1}`,
    name,
    shortDescription: `${name}만의 시선으로 고른 ${category === "lifestyle" ? "생활 소품" : "패션 아이템"}을 천천히 살펴보는 공간.`,
    category,
    styleTags: [category, styles[(index + 2) % styles.length]],
    address: `서울 성동구 성수이로 ${20 + index}길 ${3 + (index % 7)}`,
    lat,
    lng,
    hours: index % 4 === 0 ? "화–일 12:00–20:00 · 월 휴무" : "매일 11:30–20:30",
    officialUrl: "https://www.instagram.com/",
    dwellMinutes: 20 + (index % 3) * 10,
    sourceNote: "MVP 데모용 직접 큐레이션 샘플 — 공개 전 현장 검수 필요",
    imageRightsNote: "서비스 자체 제작 그래픽 사용",
    verifiedAt,
    status: "verified",
    kakaoPlaceUrl: `https://map.kakao.com/?q=${encodeURIComponent(name)}`,
  };
});

export const stores: Store[] = [
  ...sampleStores,
  {
    id: "sunlove-links-seongsu",
    slug: "sunlove-links-seongsu",
    name: "썬러브 링크스 성수",
    shortDescription: "20대가 선호할 만한 스트릿 패션 제품을 판매",
    category: "street",
    styleTags: ["street", "select"],
    address: "서울 성동구 연무장18길 14 1층, 지하1층",
    // Address: SUNLOVE official store page. Coordinates: public-data listing for
    // building 1120011500102690077005844 (소상공인시장진흥공단 상가정보).
    // Sources: https://sunlovetour.com/stores, https://udw.purpleo.kr/article/39155
    lat: 37.53942,
    lng: 127.061813,
    hours: "매일 12:00–20:00",
    officialUrl: "https://sunlovetour.com/stores",
    dwellMinutes: 30,
    sourceNote: "공식 매장 페이지 주소 및 소상공인시장진흥공단 상가정보 기반 건물 좌표",
    imageRightsNote: "서비스 자체 제작 그래픽 사용",
    verifiedAt: "2026-12-08",
    status: "verified",
    kakaoPlaceUrl: `https://map.kakao.com/?q=${encodeURIComponent("썬러브 링크스 성수")}`,
  },
];

export const startPoints: Record<StartPointCode, { name: string; lat: number; lng: number }> = {
  seongsu: { name: "성수역", lat: 37.544581, lng: 127.055961 },
  seoul_forest: { name: "서울숲역", lat: 37.543617, lng: 127.044672 },
};

export const courses: Course[] = [
  {
    id: "course-1", slug: "seongsu-new-wave", title: "성수 뉴웨이브 셀렉션",
    summary: "독립 디자이너와 감각적인 셀렉트숍을 잇는 압축 코스",
    startPoint: "seongsu", durationBucket: 90, estimatedTotalMinutes: 85, estimatedWalkMinutes: 20,
    styleTags: ["designer", "select"], editorScore: 94, editorNote: "처음 성수를 찾는 패션 탐험가를 위한 에센셜 코스",
    verifiedAt, status: "published", stopIds: ["store-1", "store-4", "store-6"],
  },
  {
    id: "course-2", slug: "seongsu-street-loop", title: "스트리트 무드 루프",
    summary: "데님부터 그래픽 웨어까지 성수의 활기를 한 바퀴",
    startPoint: "seongsu", durationBucket: 180, estimatedTotalMinutes: 165, estimatedWalkMinutes: 34,
    styleTags: ["street", "select"], editorScore: 91, editorNote: "서로 다른 스트리트 무드를 비교하는 재미가 선명해요",
    verifiedAt, status: "published", stopIds: ["sunlove-links-seongsu", "store-2", "store-7", "store-11", "store-14"],
  },
  {
    id: "course-3", slug: "seongsu-all-day", title: "성수 패션 올데이",
    summary: "디자이너, 빈티지, 라이프스타일을 넉넉히 즐기는 하루",
    startPoint: "seongsu", durationBucket: 300, estimatedTotalMinutes: 280, estimatedWalkMinutes: 52,
    styleTags: ["designer", "vintage", "lifestyle"], editorScore: 97, editorNote: "성수의 결을 폭넓게 경험하도록 리듬을 조율했어요",
    verifiedAt, status: "published", stopIds: ["store-3", "store-5", "store-10", "store-13", "store-19"],
  },
  {
    id: "course-4", slug: "forest-vintage", title: "서울숲 빈티지 산책",
    summary: "작은 빈티지 숍과 공원 옆 라이프스타일 공간",
    startPoint: "seoul_forest", durationBucket: 90, estimatedTotalMinutes: 88, estimatedWalkMinutes: 18,
    styleTags: ["vintage", "lifestyle"], editorScore: 92, editorNote: "산책하듯 가볍게 둘러보기 좋은 조합이에요",
    verifiedAt, status: "published", stopIds: ["store-8", "store-15", "store-17"],
  },
  {
    id: "course-5", slug: "forest-design-edit", title: "서울숲 디자인 에디트",
    summary: "디자인 언어가 뚜렷한 네 공간을 연결한 코스",
    startPoint: "seoul_forest", durationBucket: 180, estimatedTotalMinutes: 172, estimatedWalkMinutes: 31,
    styleTags: ["designer", "select"], editorScore: 95, editorNote: "완성도 높은 컬렉션을 차분히 비교해 보세요",
    verifiedAt, status: "published", stopIds: ["store-4", "store-9", "store-12", "store-18"],
  },
  {
    id: "course-6", slug: "forest-mix-day", title: "서울숲 믹스 앤 매치",
    summary: "패션과 오브제를 넘나드는 여유로운 다섯 정거장",
    startPoint: "seoul_forest", durationBucket: 300, estimatedTotalMinutes: 265, estimatedWalkMinutes: 46,
    styleTags: ["street", "select", "lifestyle"], editorScore: 90, editorNote: "한 가지 취향으로 정의하기 어려운 날에 권해요",
    verifiedAt, status: "published", stopIds: ["store-5", "store-10", "store-14", "store-16", "store-20"],
  },
];

export const storeById = new Map(stores.map((store) => [store.id, store]));
export const courseBySlug = new Map(courses.map((course) => [course.slug, course]));
