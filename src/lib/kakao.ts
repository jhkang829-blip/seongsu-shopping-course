import "server-only";
import { connection } from "next/server";
import { fingerprintKakaoKey } from "./kakao-map-client";

const javascriptAppKeyName = "KAKAO_MAP_JAVASCRIPT_APP_KEY";

/**
 * Kakao JavaScript keys are public browser identifiers by design. Reading the
 * value on each request keeps a replaced hosting secret in effect and avoids
 * freezing the previous key into a prerendered page.
 */
export async function getKakaoJavascriptAppKey() {
  await connection();
  const raw = process.env[javascriptAppKeyName];
  const apiKey = raw?.trim() || undefined;
  return { apiKey, fingerprint: fingerprintKakaoKey(raw) };
}
