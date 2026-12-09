export type KakaoSdkStatus = "idle" | "ready" | "error";

export type KakaoKeyFingerprint = {
  length: number;
  head: string;
  tail: string;
  hasSpace: boolean;
  hasQuote: boolean;
};

/** Length and edges only. A key of 6 characters or fewer stays hidden. */
export function fingerprintKakaoKey(value: string | undefined): KakaoKeyFingerprint | null {
  if (!value) return null;
  const hasSpace = /\s/.test(value);
  const hasQuote = /['"]/.test(value);
  const sent = value.trim();
  const reveal = sent.length > 6;
  return {
    length: sent.length,
    head: reveal ? sent.slice(0, 3) : "",
    tail: reveal ? sent.slice(-3) : "",
    hasSpace,
    hasQuote,
  };
}

export function formatKakaoKeyFingerprint(fingerprint: KakaoKeyFingerprint | null) {
  if (!fingerprint) return null;
  const edges = fingerprint.head && fingerprint.tail ? `${fingerprint.head}…${fingerprint.tail}` : "짧아서 숨김";
  const space = fingerprint.hasSpace ? "공백 있음" : "공백 없음";
  const quote = fingerprint.hasQuote ? "따옴표 있음" : "따옴표 없음";
  return `KAKAO_MAP_JAVASCRIPT_APP_KEY 지문 ${fingerprint.length}자 · ${edges} · ${space} · ${quote}`;
}

/** Official sample: `sdk.js?appkey=...` uses the default autoload. */
export function createKakaoSdkUrl(apiKey: string) {
  const params = new URLSearchParams({ appkey: apiKey });
  return `https://dapi.kakao.com/v2/maps/sdk.js?${params.toString()}`;
}

export function getKakaoMapNotice(hasApiKey: boolean, status: KakaoSdkStatus) {
  if (!hasApiKey || status === "error") return "성수동 자체 좌표 지도로 표시합니다.";
  if (status === "ready") return null;
  return "카카오 지도를 불러오는 중입니다.";
}
