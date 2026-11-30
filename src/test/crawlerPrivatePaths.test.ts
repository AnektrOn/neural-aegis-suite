import { describe, expect, it } from "vitest";
import { CRAWLER_DISALLOW_PREFIXES, isLoginRequiredPath } from "@/seo/crawlerPrivatePaths";
import { MEMBER_APP_PATH_PREFIXES } from "@/seo/memberAppPathPrefixes";
import { buildLoginRequiredNoindexRecords } from "@/seo/seoPages";

describe("crawlerPrivatePaths", () => {
  it("includes every member shell prefix", () => {
    for (const prefix of MEMBER_APP_PATH_PREFIXES) {
      expect(CRAWLER_DISALLOW_PREFIXES).toContain(prefix);
    }
  });

  it("treats marketing routes as not login-required", () => {
    expect(isLoginRequiredPath("/")).toBe(false);
    expect(isLoginRequiredPath("/pricing")).toBe(false);
    expect(isLoginRequiredPath("/tools/ceo-decision-fatigue-index")).toBe(false);
    expect(isLoginRequiredPath("/blog/coach-ia-dirigeants-sparring-vocal")).toBe(false);
  });

  it("treats member and tool run paths as login-required", () => {
    expect(isLoginRequiredPath("/journal")).toBe(true);
    expect(isLoginRequiredPath("/toolbox")).toBe(true);
    expect(isLoginRequiredPath("/admin/users")).toBe(true);
    expect(isLoginRequiredPath("/tools/foo/run")).toBe(true);
  });

  it("generates noindex prerender stubs for new private prefixes", () => {
    const records = buildLoginRequiredNoindexRecords();
    expect(records.some((r) => r.route === "/journal")).toBe(true);
    expect(records.some((r) => r.route === "/admin")).toBe(true);
    expect(records.every((r) => r.robots === "noindex, nofollow")).toBe(true);
  });
});