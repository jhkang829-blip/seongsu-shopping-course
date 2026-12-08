import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createKakaoSdkUrl,
  getKakaoMapNotice,
  KAKAO_SDK_LOAD_TIMEOUT_MS,
  scheduleKakaoSdkTimeout,
} from "./kakao-map-client";

describe("Kakao map client configuration", () => {
  afterEach(() => vi.useRealTimers());

  it("builds the official SDK URL with deferred autoload", () => {
    const url = new URL(createKakaoSdkUrl("dummy public key"));

    expect(url.origin).toBe("https://dapi.kakao.com");
    expect(url.pathname).toBe("/v2/maps/sdk.js");
    expect(url.searchParams.get("appkey")).toBe("dummy public key");
    expect(url.searchParams.get("autoload")).toBe("false");
  });

  it("switches to the GPS fallback after an SDK error or timeout", () => {
    expect(KAKAO_SDK_LOAD_TIMEOUT_MS).toBeGreaterThan(0);
    expect(getKakaoMapNotice(true, "idle")).toBe("카카오 지도를 불러오는 중입니다.");
    expect(getKakaoMapNotice(true, "error")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(false, "idle")).toBe("성수동 자체 좌표 지도로 표시합니다.");
    expect(getKakaoMapNotice(true, "ready")).toBeNull();
  });

  it("ends a stalled SDK load after the timeout", () => {
    vi.useFakeTimers();
    const onTimeout = vi.fn();
    const cancel = scheduleKakaoSdkTimeout(onTimeout);

    vi.advanceTimersByTime(KAKAO_SDK_LOAD_TIMEOUT_MS - 1);
    expect(onTimeout).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onTimeout).toHaveBeenCalledOnce();
    cancel();
  });
});
