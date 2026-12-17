import { describe, it, expect } from "vitest";
import { initDataFromHash } from "./telegram";

describe("Telegram Mini App launch data", () => {
  it("reads tgWebAppData from the launch address", () => {
    const data = "query_id=AAE&user=%7B%22id%22%3A5002%7D&auth_date=1&hash=ab";
    expect(initDataFromHash(`#tgWebAppData=${encodeURIComponent(data)}&tgWebAppVersion=8.0&tgWebAppPlatform=ios`)).toBe(data);
  });
  it("is empty outside Telegram", () => {
    expect(initDataFromHash("")).toBe("");
    expect(initDataFromHash("#section-2")).toBe("");
  });
});
