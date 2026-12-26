// @vitest-environment node

import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import {
  baseMetadata,
  PAGES,
  pageMetadata,
  robotsRules,
  sitemapEntries,
} from "./pages";
import { searchAllowed, siteUrl } from "./site-settings";

const BEFORE_LAUNCH = {};
const LIVE = {
  NEXT_PUBLIC_SITE_URL: "https://www.example.com/",
  NEXT_PUBLIC_ALLOW_SEARCH: "true",
};

describe("each page's title and description", () => {
  it("every page has its own", () => {
    const pages = Object.values(PAGES);
    expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
    expect(new Set(pages.map((page) => page.description)).size).toBe(
      pages.length,
    );
    expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
  });

  it("titles carry the name and descriptions fit a search result", () => {
    for (const page of Object.values(PAGES)) {
      expect(page.title).toContain(`${SITE_NAME}`);
      expect(page.title.length).toBeLessThanOrEqual(70);
      expect(page.description.length).toBeGreaterThan(40);
      expect(page.description.length).toBeLessThanOrEqual(200);
    }
  });

  it("the pricing description takes its prices from the shared prices", () => {
    expect(PAGES.pricing.description).toBe(
      "Start with no monthly fee and $1.00 per card order, paid by the guest. Or pay a flat $149 a month, or $139 a month paid yearly. Every plan has the whole product.",
    );
  });

  it("makes no claim the pages do not make", () => {
    const words = Object.values(PAGES)
      .map((page) => `${page.title} ${page.description}`)
      .join(" ");
    expect(words).not.toMatch(
      /trusted|#1|best|leading|thousands|hundreds|award|free trial|sign up|theme|template|\d+%|\d+x\b/i,
    );
  });

  it.each(["home", "pricing", "demo", "booked"] as const)(
    "the %s page's tags carry its title, description and address",
    (id) => {
      const metadata = pageMetadata(id, BEFORE_LAUNCH);
      expect(metadata.title).toEqual({ absolute: PAGES[id].title });
      expect(metadata.description).toBe(PAGES[id].description);
      expect(metadata.alternates?.canonical).toBe(PAGES[id].path);
      expect(metadata.openGraph).toMatchObject({
        title: PAGES[id].title,
        description: PAGES[id].description,
        url: PAGES[id].path,
        siteName: `${SITE_NAME}`,
      });
      expect(metadata.twitter).toMatchObject({
        card: "summary_large_image",
        title: PAGES[id].title,
      });
    },
  );
});

describe("the site's address comes from one setting", () => {
  it("is not set by default, and nothing has an address typed in", () => {
    expect(siteUrl(BEFORE_LAUNCH)).toBeNull();
    expect(String(baseMetadata(BEFORE_LAUNCH).metadataBase)).toMatch(
      /^http:\/\/localhost:\d+\/$/,
    );
  });

  it("is used everywhere once set", () => {
    expect(siteUrl(LIVE)).toBe("https://www.example.com");
    expect(String(baseMetadata(LIVE, []).metadataBase)).toBe(
      "https://www.example.com/",
    );
    expect(sitemapEntries(LIVE).map((entry) => entry.url)).toEqual([
      "https://www.example.com/",
      "https://www.example.com/pricing",
      "https://www.example.com/demo",
    ]);
    expect(robotsRules(LIVE).sitemap).toBe(
      "https://www.example.com/sitemap.xml",
    );
  });

  it("refuses an address that is not https", () => {
    expect(() =>
      siteUrl({ NEXT_PUBLIC_SITE_URL: "http://www.example.com" }),
    ).toThrow("https://");
  });
});

describe("search engines stay out until launch", () => {
  it("by default robots.txt turns everyone away and every page says noindex", () => {
    expect(searchAllowed(BEFORE_LAUNCH)).toBe(false);
    expect(robotsRules(BEFORE_LAUNCH)).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
    for (const id of ["home", "pricing", "demo", "booked"] as const)
      expect(pageMetadata(id, BEFORE_LAUNCH).robots).toEqual({
        index: false,
        follow: false,
      });
  });

  it("only the exact value “true” lets them in", () => {
    for (const value of ["", "1", "yes", "TRUE", "false"])
      expect(
        searchAllowed({
          NEXT_PUBLIC_SITE_URL: "https://www.example.com",
          NEXT_PUBLIC_ALLOW_SEARCH: value,
        }),
      ).toBe(false);
  });

  it("one setting lets them in to every page but the booked page", () => {
    expect(searchAllowed(LIVE)).toBe(true);
    expect(robotsRules(LIVE).rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/demo/booked"],
    });
    for (const id of ["home", "pricing", "demo"] as const)
      expect(pageMetadata(id, LIVE).robots).toEqual({
        index: true,
        follow: true,
      });
    expect(pageMetadata("booked", LIVE).robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it("refuses to let them in without the site's address", () => {
    expect(() => searchAllowed({ NEXT_PUBLIC_ALLOW_SEARCH: "true" })).toThrow(
      "NEXT_PUBLIC_SITE_URL is not set",
    );
  });

  it("the sitemap never lists the booked page", () => {
    for (const env of [BEFORE_LAUNCH, LIVE])
      expect(
        sitemapEntries(env).map((entry) => new URL(entry.url).pathname),
      ).toEqual(["/", "/pricing", "/demo"]);
  });
});
