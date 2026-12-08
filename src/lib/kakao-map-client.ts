export type KakaoSdkStatus = "idle" | "ready" | "error";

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
