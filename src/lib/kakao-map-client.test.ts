import { describe, expect, it } from "vitest";
import { createKakaoSdkUrl, fingerprintKakaoKey, formatKakaoKeyFingerprint, getKakaoMapNotice } from "./kakao-map-client";

describe("Kakao map client configuration", () => {
  it("builds the official SDK URL with default autoload", () => {
    const url = new URL(createKakaoSdkUrl("dummy public key"));

    expect(url.origin).toBe("https://dapi.kakao.com");
    expect(url.pathname).toBe("/v2/maps/sdk.js");
    expect(url.searchParams.get("appkey")).toBe("dummy public key");
    expect(url.searchParams.has("autoload")).toBe(false);
  });

  it("shows only the length and edges of the JavaScript key", () => {
    const clean = fingerprintKakaoKey("abc123456789xyz");
    expect(clean).toEqual({ length: 15, head: "abc", tail: "xyz", hasSpace: false, hasQuote: false });
    expect(formatKakaoKeyFingerprint(clean)).toBe(
      "KAKAO_MAP_JAVASCRIPT_APP_KEY 지문 15자 · abc…xyz · 공백 없음 · 따옴표 없음",
    );

    const wrapped = fingerprintKakaoKey("  'abc123456789xyz'  ");
    expect(wrapped).toMatchObject({ length: 17, head: "'ab", tail: "yz'", hasSpace: true, hasQuote: true });
    expect(formatKakaoKeyFingerprint(fingerprintKakaoKey("short"))).toContain("짧아서 숨김");
    expect(fingerprintKakaoKey(undefined)).toBeNull();
  });

  it("keeps the GPS fallback for a missing key or a failed SDK load", () => {
    expect(getKakaoMapNotice(true, "idle")).toBe("카카오 지도를 불러오는 중입니다.");
    expect(getKakaoMapNotice(true, "error")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(false, "idle")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(true, "ready")).toBeNull();
  });
});
