# 성수 코스

편집자가 직접 구성한 성수동 패션·편집숍 코스를 출발점, 시간, 취향에 맞춰 추천하는 모바일 우선 Next.js MVP입니다.

## 실행

Node.js 22 이상을 권장합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`http://localhost:3000`에서 출발점·시간·취향을 고르면 최대 3개의 코스를 확인할 수 있습니다. 키를 설정하지 않거나 SDK 로드가 실패해도 성수동 자체 좌표 지도와 매장 마커가 동작합니다.

## 환경변수

- `KAKAO_MAP_JAVASCRIPT_APP_KEY`: 브라우저 지도 전용 JavaScript 키. JavaScript SDK가 브라우저에서 키를 사용하므로 공개 식별자이며, Kakao Developers에서 운영 도메인을 반드시 제한해야 합니다.
- `KAKAO_MAP_REST_API_KEY`: 서버 전용 REST 키. 클라이언트 번들에 포함되지 않습니다.

실제 키는 저장소나 채팅에 남기지 마세요. `.env.example`에는 변수 이름만 기록합니다. Grok Build에서는 앱의 안전한 시크릿 입력 폼에 `KAKAO_MAP_JAVASCRIPT_APP_KEY` 값을 추가합니다. `NEXT_PUBLIC_` 접두사는 플랫폼의 앱 시크릿 바인딩 예약 규칙과 충돌하고 이전 키를 뜻하지 않게 재사용할 수 있으므로 호환 폴백도 제공하지 않습니다.

지도 페이지는 이 값을 요청마다 읽습니다. 시크릿을 새 JavaScript 키로 바꾼 뒤 Apply를 하면 다음 요청부터 그 값이 사용되고, 빌드 파일에는 키를 넣지 않습니다.

카카오 개발자 콘솔에서는 다음 순서로 공개 앱 도메인을 제한합니다.

1. 앱 관리에서 사용할 앱을 선택합니다.
2. **앱 → 플랫폼 키 → JavaScript 키**로 이동해 지도용 JavaScript 키를 선택합니다.
3. **JavaScript SDK 도메인**에 `https://seongsu-course.apps.grok.bot`을 등록하고 저장합니다.
4. REST API 키나 어드민 키가 아닌 해당 JavaScript 키만 `KAKAO_MAP_JAVASCRIPT_APP_KEY` 값으로 추가합니다.

공식 안내: [앱과 JavaScript 키 설정](https://developers.kakao.com/docs/ko/app-setting/app), [JavaScript SDK 시작하기](https://developers.kakao.com/docs/ko/javascript/getting-started)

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
- `/courses/[slug]`: 코스 상세, 순서형 매장 목록, 지도 폴백, 카카오맵 링크
- `/api/courses`, `/api/courses/[slug]`: 코스 API
- `/api/routes/walk`: 사용자별 간단한 요청 제한을 적용한 세션용 경로 API
