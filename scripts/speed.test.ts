// @vitest-environment node
import { describe, expect, it } from "vitest";
import { sitemapEntries } from "../src/content/pages.ts";
import { LIMITS, middle, PAGES, problemsWith } from "./speed.ts";

describe("the speed check", () => {
  it("measures every page of the site", () => {
    const listed = sitemapEntries({}).map(({ url }) => new URL(url).pathname);
    expect([...PAGES].sort()).toEqual([...listed, "/demo/booked"].sort());
  });

  it("holds each page to 95 for speed, 100 for accessibility and under 2 seconds", () => {
    expect(LIMITS).toEqual({
      speed: 95,
      accessibility: 100,
      mainContentMs: 2000,
    });
  });

  it("takes the middle of three runs", () => {
    expect(middle([99, 80, 96])).toBe(96);
    expect(middle([1500, 1500, 4000])).toBe(1500);
  });

  it("passes a page at the limits", () => {
    expect(
      problemsWith("/", { speed: 95, accessibility: 100, mainContentMs: 1999 }),
    ).toEqual([]);
  });

  it("names each thing that is wrong with a page", () => {
    expect(
      problemsWith("/", { speed: 94, accessibility: 99, mainContentMs: 2000 }),
    ).toEqual([
      "/: speed score 94, under 95",
      "/: accessibility score 99, under 100",
      "/: main content shows after 2000 ms, not under 2000 ms",
    ]);
  });
});
