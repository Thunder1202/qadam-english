import crypto from "node:crypto";

/** Codes are compared after trimming, removing spaces and upper-casing, so "qd-7kx 4" works. The bot uses the same rule. */
export const normalizeCode = (c: string) => c.replace(/\s+/g, "").toUpperCase();
export const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
export const hashCode = (c: string) => sha256("qadam-code:" + normalizeCode(c));

const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0 O 1 I L
export function newCode(): string {
  const b = crypto.randomBytes(6);
  return "QD-" + Array.from(b, x => ALPHA[x % ALPHA.length]).join("");
}
export const newToken = () => crypto.randomBytes(32).toString("base64url");
export const hashToken = (t: string) => sha256("qadam-device:" + t);

/** For “Sign in with Telegram”: t.me/<bot>?start=w_… carries only the HASH of this browser's new sign-in key (43 safe
    characters; Telegram allows 64), so the link never gives anyone the key. The bot turns it back into the hash. */
export const telegramStartParam = (token: string) => "w_" + Buffer.from(hashToken(token), "hex").toString("base64url");
