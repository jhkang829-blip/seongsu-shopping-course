import "server-only";

/**
 * Kakao JavaScript keys are public browser identifiers by design. Reading the
 * value here keeps it out of source control and limits environment access to
 * the server boundary; the SDK loader receives it only on map pages.
 */
export function getKakaoJavascriptAppKey() {
  const value = process.env.KAKAO_MAP_JAVASCRIPT_APP_KEY?.trim();
  return value || undefined;
}
