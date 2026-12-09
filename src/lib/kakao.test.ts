import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({
  connection: vi.fn(async () => undefined),
}));

import { connection } from "next/server";
import { getKakaoJavascriptAppKey } from "./kakao";

const keyName = "KAKAO_MAP_JAVASCRIPT_APP_KEY";

describe("Kakao JavaScript key lookup", () => {
  const previous = process.env[keyName];

  afterEach(() => {
    if (previous === undefined) delete process.env[keyName];
    else process.env[keyName] = previous;
  });

  it("reads the current server secret on each call", async () => {
    process.env[keyName] = "replaced-public-key";
    await expect(getKakaoJavascriptAppKey()).resolves.toMatchObject({ apiKey: "replaced-public-key" });

    process.env[keyName] = "newer-public-key";
    await expect(getKakaoJavascriptAppKey()).resolves.toMatchObject({
      apiKey: "newer-public-key",
      fingerprint: { length: "newer-public-key".length, head: "new", tail: "key", hasSpace: false, hasQuote: false },
    });
    expect(connection).toHaveBeenCalled();
  });

  it("treats a blank secret as missing and keeps whitespace in the fingerprint", async () => {
    process.env[keyName] = "   ";
    await expect(getKakaoJavascriptAppKey()).resolves.toEqual({
      apiKey: undefined,
      fingerprint: { length: 0, head: "", tail: "", hasSpace: true, hasQuote: false },
    });
  });
});
