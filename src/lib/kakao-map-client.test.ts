import { describe, expect, it } from "vitest";
import { createKakaoSdkUrl, getKakaoMapNotice } from "./kakao-map-client";

describe("Kakao map client configuration", () => {
  it("builds the official SDK URL with default autoload", () => {
    const url = new URL(createKakaoSdkUrl("dummy public key"));

    expect(url.origin).toBe("https://dapi.kakao.com");
    expect(url.pathname).toBe("/v2/maps/sdk.js");
    expect(url.searchParams.get("appkey")).toBe("dummy public key");
    expect(url.searchParams.has("autoload")).toBe(false);
  });

  it("keeps the GPS fallback for a missing key or a failed SDK load", () => {
    expect(getKakaoMapNotice(true, "idle")).toBe("카카오 지도를 불러오는 중입니다.");
    expect(getKakaoMapNotice(true, "error")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(false, "idle")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(true, "ready")).toBeNull();
  });
});
