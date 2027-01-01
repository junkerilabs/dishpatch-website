import type { SourceId } from "./sources";

// What every article has apart from its text: the list on /blog, the page's
// tags, the sitemap and the structured data all read it from here. The text is
// in src/content/articles/, one file for each.

export type Article = {
  slug: string;
  title: string;
  /** Under the title, on the list and in a search result. */
  description: string;
  /** The day it went online, and the day its facts were last checked, as 2027-01-31. */
  published: string;
  updated: string;
  sources: SourceId[];
};

export const ARTICLES = {
  commission: {
    slug: "delivery-app-commission-cost",
    title: "What delivery app commission really costs a restaurant",
    description:
      "What DoorDash, Uber Eats and Grubhub charge a restaurant, what that comes to on one order and in a month, and how to find your own real rate.",
    published: "2027-01-01",
    updated: "2027-01-01",
    sources: ["doordash", "uberEats", "grubhub", "stripe"],
  },
  ownWebsite: {
    slug: "take-orders-on-your-own-website",
    title: "How to take orders on your own restaurant website",
    description:
      "What to decide before you switch it on, the test orders to place first, how to bring guests to it, and what to ask anyone who sells it to you.",
    published: "2027-01-01",
    updated: "2027-01-01",
    sources: ["googleOrdering", "stripe"],
  },
  phoneOrders: {
    slug: "phone-orders-with-fewer-mistakes",
    title: "Phone orders with fewer mistakes",
    description:
      "A script for taking an order by phone, an order sheet to copy, and what to do about allergies, card numbers and the Friday rush.",
    published: "2027-01-01",
    updated: "2027-01-01",
    sources: ["fdaAllergens", "pciCodes"],
  },
} as const satisfies Record<string, Article>;

export type ArticleId = keyof typeof ARTICLES;

export const articlePath = (article: Article) => `/blog/${article.slug}`;

/** The day in words, as a reader sees it: January 1, 2027. */
export const dayInWords = (day: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${day}T12:00:00Z`));
