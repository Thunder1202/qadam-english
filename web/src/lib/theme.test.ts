import { describe, it, expect, beforeEach, vi } from "vitest";
import { getTheme, setTheme } from "./theme";

function mockSystemDark(dark: boolean) {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({
    matches: dark && q.includes("dark"), media: q, addEventListener() {}, removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
}

describe("theme", () => {
  beforeEach(() => { localStorage.clear(); delete document.documentElement.dataset.theme; });

  it("setTheme saves the choice and applies it to <html>", () => {
    mockSystemDark(false);
    setTheme("dark");
    expect(localStorage.getItem("qd-theme")).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("follows the system when nothing is saved", () => {
    mockSystemDark(true);
    expect(getTheme()).toBe("dark");
    mockSystemDark(false);
    expect(getTheme()).toBe("light");
  });

  it("a saved choice beats the system", () => {
    mockSystemDark(true);
    localStorage.setItem("qd-theme", "light");
    expect(getTheme()).toBe("light");
  });
});
