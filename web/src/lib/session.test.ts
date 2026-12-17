import { describe, it, expect, beforeEach } from "vitest";
import { signIn, currentUser, signOut } from "./session";

describe("sign-in with a code", () => {
  beforeEach(() => localStorage.clear());
  it("a student code signs in as that student and is remembered", () => {
    expect(signIn("qd-aziz")).toBe("student");
    expect(currentUser()).toMatchObject({ name: "Aziz", role: "student" });
  });
  it("the supervisor code signs in as supervisor", () => expect(signIn("QD-SUPV")).toBe("supervisor"));
  it("a wrong code returns null and signs nobody in", () => {
    expect(signIn("abc")).toBeNull();
    expect(currentUser()).toBeNull();
  });
  it("sign out forgets the user", () => { signIn("QD-MALI"); signOut(); expect(currentUser()).toBeNull(); });
});
