// @vitest-environment node

import { describe, expect, it } from "vitest";
import { SITE_NAME } from "@/content/site";
import { ARTICLES, articlePath } from "./articles";
import { HELP, articlePath as helpPath, topicPath } from "./help";
import { TOPICS, type TopicId } from "./help/types";
import {
  articleMetadata,
  baseMetadata,
  DESCRIPTION_LIMIT,
  PAGES,
  pageMetadata,
  robotsRules,
  sitemapEntries,
  TITLE_LIMIT,
} from "./pages";
import { searchAllowed, siteUrl } from "./site-settings";

const HELP_PATHS = [
  ...(Object.keys(TOPICS) as TopicId[]).map(topicPath),
  ...HELP.map(({ slug }) => helpPath(slug)),
];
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
      expect(page.title.length).toBeLessThanOrEqual(TITLE_LIMIT);
      expect(page.description.length).toBeGreaterThan(40);
      expect(page.description.length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
    }
  });

  it("the pricing description takes its prices from the shared prices", () => {
    expect(PAGES.pricing.description).toBe(
      "Start with no monthly fee and $1.00 per card order, paid by the guest. Or pay a flat $149 a month as an early adopter.",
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

  it.each(Object.keys(PAGES) as (keyof typeof PAGES)[])(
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

describe("articles", () => {
  it("each has its own address, a title that fits, and sources", () => {
    const articles = Object.values(ARTICLES);
    expect(new Set(articles.map(articlePath)).size).toBe(articles.length);
    for (const article of articles) {
      expect(article.slug).toMatch(/^[a-z]+(-[a-z]+)+$/);
      expect(article.title.length).toBeLessThanOrEqual(60);
      expect(article.description.length).toBeLessThanOrEqual(160);
      expect(article.sources.length).toBeGreaterThan(0);
      expect(article.updated >= article.published).toBe(true);
    }
  });

  it("their tags fit a search result too", () => {
    for (const id of Object.keys(ARTICLES) as (keyof typeof ARTICLES)[]) {
      const { title, description } = articleMetadata(id, BEFORE_LAUNCH);
      const { absolute } = title as { absolute: string };
      expect(absolute).toContain(ARTICLES[id].title);
      expect(absolute.length).toBeLessThanOrEqual(TITLE_LIMIT);
      expect(description?.length).toBeLessThanOrEqual(DESCRIPTION_LIMIT);
    }
  });

  it("their tags say they are articles, with their days", () => {
    const metadata = articleMetadata("commission", BEFORE_LAUNCH);
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: ARTICLES.commission.published,
      url: articlePath(ARTICLES.commission),
    });
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(articleMetadata("commission", LIVE).robots).toEqual({
      index: true,
      follow: true,
    });
  });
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
      "https://www.example.com/commission-calculator",
      "https://www.example.com/blog",
      "https://www.example.com/help",
      "https://www.example.com/about",
      "https://www.example.com/contact",
      "https://www.example.com/privacy",
      "https://www.example.com/terms",
      "https://www.example.com/partner-terms",
      "https://www.example.com/blog/delivery-app-commission-cost",
      "https://www.example.com/blog/take-orders-on-your-own-website",
      "https://www.example.com/blog/phone-orders-with-fewer-mistakes",
      ...HELP_PATHS.map((path) => `https://www.example.com${path}`),
    ]);
    expect(robotsRules(LIVE).sitemap).toBe(
      "https://www.example.com/sitemap.xml",
    );
  });

  it("has to be set where Cloudflare builds what goes online", () => {
    expect(() => siteUrl({ WORKERS_CI: "1" })).toThrow(
      "NEXT_PUBLIC_SITE_URL is not set",
    );
    expect(siteUrl({ ...LIVE, WORKERS_CI: "1" })).toBe(
      "https://www.example.com",
    );
  });

  it("refuses an address that is not https", () => {
    expect(() =>
      siteUrl({ NEXT_PUBLIC_SITE_URL: "http://www.example.com" }),
    ).toThrow("https://");
  });
});

describe("the sitemap's days", () => {
  it("gives each page the day it last changed, and none that is still to come", () => {
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString();
    for (const { url, lastModified } of sitemapEntries(LIVE)) {
      expect(lastModified, url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(String(lastModified) < tomorrow, url).toBe(true);
    }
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
    const rule = { allow: "/", disallow: ["/demo/booked"] };
    expect(robotsRules(LIVE).rules).toEqual([
      { userAgent: "*", ...rule },
      // The crawlers that answer questions in ChatGPT and Claude, by name.
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
        ],
        ...rule,
      },
    ]);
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
      ).toEqual([
        "/",
        "/pricing",
        "/demo",
        "/commission-calculator",
        "/blog",
        "/help",
        "/about",
        "/contact",
        "/privacy",
        "/terms",
        "/partner-terms",
        "/blog/delivery-app-commission-cost",
        "/blog/take-orders-on-your-own-website",
        "/blog/phone-orders-with-fewer-mistakes",
        ...HELP_PATHS,
      ]);
  });
});
