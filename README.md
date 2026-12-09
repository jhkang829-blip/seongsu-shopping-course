# 성수 코스

편집자가 직접 구성한 성수동 패션·편집숍 코스를 출발점, 시간, 취향에 맞춰 추천하는 모바일 우선 Next.js MVP입니다.

## 실행

Node.js 22 이상을 권장합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`http://localhost:3000`에서 출발점·시간·취향을 고르면 최대 3개의 코스를 확인할 수 있습니다. 코스 지도는 OpenStreetMap 타일과 Leaflet으로 매장 좌표 마커를 표시하며, 카카오 JavaScript 키는 쓰지 않습니다.

## 환경변수

- `KAKAO_MAP_REST_API_KEY`: 도보 경로 API용 서버 전용 키. 없으면 직선 경로로 대체합니다. 코스 지도에는 전달하지 않습니다.

실제 키는 저장소나 채팅에 남기지 마세요. `.env.example`에는 변수 이름만 기록합니다.

## 품질 확인

```bash
npm test
npm run lint
npm run build
```

추천 테스트는 출발점/시간/스타일 필터, 결정적 정렬, 0건 폴백, 60일 검수 유효기간을 검증합니다.

## 데이터와 지도 정책

- `src/lib/data.ts`의 샘플 매장은 UI/로직 검증용이며, 공개 전 실제 현장 조사, 출처, 이미지 권리, 영업정보 검수가 필요합니다.
- `썬러브 링크스 성수`의 주소·영업시간은 [SUNLOVE 공식 매장 페이지](https://sunlovetour.com/stores), 좌표(37.539420, 127.061813)는 소상공인시장진흥공단 상가정보를 표시한 [공공데이터 기반 페이지](https://udw.purpleo.kr/article/39155)에서 2026-12-08에 확인했습니다.
- 매장 좌표와 설명은 카카오 응답을 복사한 값이 아닙니다.
- 카카오 장소/경로 응답은 DB, 정적 파일, CDN에 저장하지 않습니다. 저장 가능한 카카오 필드는 장소 ID와 장소 URL뿐입니다.
- `/api/routes/walk` 응답은 `Cache-Control: no-store`이며, 키나 서비스 연동이 없으면 자체 샘플 좌표의 직선 경로를 반환합니다.
- 현재 위치, 이동 기록, 개인정보는 수집하지 않습니다.

## 주요 경로

- `/`: 추천 조건 선택
- `/courses`: 추천 결과와 0건 폴백
- `/courses/[slug]`: 코스 상세, 순서형 매장 목록, OpenStreetMap 지도, 외부 지도 링크
- `/api/courses`, `/api/courses/[slug]`: 코스 API
- `/api/routes/walk`: 사용자별 간단한 요청 제한을 적용한 세션용 경로 API
