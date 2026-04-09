import { describe, expect, it } from "vitest";
import { siteBaseUrl, withBase } from "@/lib/site";

describe("withBase", () => {
  it("prefixes local assets with the configured base url", () => {
    expect(withBase("/resume.pdf")).toBe(`${siteBaseUrl}resume.pdf`);
    expect(withBase("assets/images/profile.png")).toBe(`${siteBaseUrl}assets/images/profile.png`);
  });

  it("preserves external and hash-only links", () => {
    expect(withBase("https://github.com/iiinderr")).toBe("https://github.com/iiinderr");
    expect(withBase("mailto:gaggisingh5678@gmail.com")).toBe("mailto:gaggisingh5678@gmail.com");
    expect(withBase("#contact")).toBe("#contact");
  });
});
