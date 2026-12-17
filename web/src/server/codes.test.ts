// @vitest-environment node
import { describe, it, expect } from "vitest";
import { normalizeCode, hashCode, newCode, newToken, hashToken } from "./codes";

describe("sign-in codes", () => {
  it("normalize: trims, drops spaces, upper-cases", () => expect(normalizeCode("  qd-7kx 4 ")).toBe("QD-7KX4"));
  it("the same code typed differently gives the same hash", () => expect(hashCode("qd-7kx4")).toBe(hashCode(" QD-7KX4")));
  it("hash is sha256 hex, not the code", () => {
    expect(hashCode("QD-7KX4")).toMatch(/^[0-9a-f]{64}$/);
    expect(hashCode("QD-7KX4")).not.toContain("7KX4");
  });
  it("new codes look like QD-XXXXXX with no look-alike letters (0 O 1 I L)", () => {
    const codes = Array.from({ length: 300 }, newCode);
    for (const c of codes) expect(c).toMatch(/^QD-[A-HJKMNP-Z2-9]{6}$/);
    expect(new Set(codes).size).toBe(300);
  });
  it("device tokens are long and random; stored only as a hash", () => {
    const t = newToken();
    expect(t.length).toBeGreaterThanOrEqual(40);
    expect(hashToken(t)).toMatch(/^[0-9a-f]{64}$/);
    expect(newToken()).not.toBe(t);
  });
});

describe("Sign in with Telegram link", () => {
  it("carries the hash of the key, not the key, in a form Telegram accepts", async () => {
    const { telegramStartParam, hashToken, newToken } = await import("./codes");
    const t = newToken(), p = telegramStartParam(t);
    expect(p).toMatch(/^w_[A-Za-z0-9_-]{43}$/);
    expect(p.length).toBeLessThanOrEqual(64);
    expect(p).not.toContain(t);
    expect(Buffer.from(p.slice(2), "base64url").toString("hex")).toBe(hashToken(t));
  });
});
