import "server-only";
import { connection } from "next/server";

const javascriptAppKeyName = "KAKAO_MAP_JAVASCRIPT_APP_KEY";

/**
 * Kakao JavaScript keys are public browser identifiers by design. Reading the
 * value on each request keeps a replaced hosting secret in effect and avoids
 * freezing the previous key into a prerendered page.
 */
export async function getKakaoJavascriptAppKey() {
  await connection();
  const value = process.env[javascriptAppKeyName]?.trim();
  return value || undefined;
}
