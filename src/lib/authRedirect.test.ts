import { describe, expect, it } from "vitest";
import { defaultGuestRedirect, resolveGuestRedirect } from "./authRedirect";

describe("authRedirect", () => {
  it("defaults guest redirect to quiz", () => {
    expect(defaultGuestRedirect()).toBe("/quiz");
    expect(resolveGuestRedirect(null)).toBe("/quiz");
  });

  it("honors safe redirect paths", () => {
    expect(resolveGuestRedirect("/quiz")).toBe("/quiz");
    expect(resolveGuestRedirect("/visitor")).toBe("/visitor");
  });

  it("maps retired newsletter paths to quiz", () => {
    expect(resolveGuestRedirect("/newsletter")).toBe("/quiz");
    expect(resolveGuestRedirect("/newsletter/mai-2026")).toBe("/quiz");
  });
});