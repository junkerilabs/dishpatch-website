import type { Metadata, MetadataRoute } from "next";
import { CALL_MINUTES } from "@/lib/booking";
import {
  LATER_MONTHLY_CENTS,
  OFFER_ANNUAL,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  price,
  usd,
} from "@/lib/pricing";
import { ARTICLES, type ArticleId, articlePath } from "./articles";
import { CLAIMS, type Claim, claimsStoppingLaunch } from "./claims";
import {
  HELP,
  HELP_UPDATED,
  articlePath as helpPath,
  inTopic,
  plain,
  topicPath,
} from "./help";
import { type HelpArticle, TOPICS, type TopicId } from "./help/types";
import { SITE_NAME, SOCIAL_IMAGE_ALT } from "./site";
import { LOCAL_SITE_URL, searchAllowed, siteUrl } from "./site-settings";

type Env = Record<string, string | undefined>;

type PageInfo = {
  path: string;
  /** The full title, as a browser tab and a search result show it. */
  title: string;
  description: string;
  /** The day its content last changed, as 2027-01-31. The sitemap gives it. */
  updated: string;
  /** False for a page that should never be in search results or the sitemap. */
  listed: boolean;
  /** True when scripts/make-social-image.ts draws a picture beside the page. */
  ownPicture?: boolean;
};

/** A search result shows about this many characters, and cuts the rest. */
export const TITLE_LIMIT = 60;
export const DESCRIPTION_LIMIT = 160;

/** Each page's own title and description. No claim here that the page does not make. */
export const PAGES = {
  home: {
    path: "/",
    title: `Online ordering on your own website, no commission · ${SITE_NAME}`,
    description: `${SITE_NAME} gives your restaurant its own website with pickup and delivery ordering, rewards and live kitchen orders. No commission on food.`,
    updated: "2027-01-01",
    listed: true,
  },
  pricing: {
    path: "/pricing",
    title: `Restaurant online ordering prices · ${SITE_NAME}`,
    description: `Start with no monthly fee and ${usd(ORDER_FEE_CENTS)} per card order, paid by the guest. Or pay a flat ${price(PLAN_CENTS.monthly)} a month${LATER_MONTHLY_CENTS === null ? "" : " as an early adopter"}${OFFER_ANNUAL ? `, or ${price(PLAN_CENTS.annual)} a month paid yearly` : ""}.`,
    updated: "2027-01-01",
    listed: true,
  },
  demo: {
    path: "/demo",
    title: `Book a demo of restaurant online ordering · ${SITE_NAME}`,
    description: `A ${CALL_MINUTES}-minute video call with someone who knows the product: a restaurant’s site, an order from checkout to the kitchen ticket, and the admin.`,
    updated: "2027-01-01",
    listed: true,
  },
  calculator: {
    path: "/commission-calculator",
    title: `Delivery app commission calculator for restaurants · ${SITE_NAME}`,
    description:
      "Type in your orders, your average order and your commission, and see what a month costs on a delivery app and on your own ordering website.",
    updated: "2027-01-01",
    listed: true,
    ownPicture: true,
  },
  blog: {
    path: "/blog",
    title: `Guides for restaurant owners · ${SITE_NAME}`,
    description:
      "Short guides for restaurant owners: what delivery apps cost, taking orders on your own website, and phone orders with fewer mistakes.",
    updated: "2027-01-01",
    listed: true,
    ownPicture: true,
  },
  help: {
    path: "/help",
    title: `Help center for restaurant staff and owners · ${SITE_NAME}`,
    description: `Short steps for the ${SITE_NAME} POS, KDS, admin and website: orders, payments, printers, PINs, hours and the menu. Search or pick a topic.`,
    updated: HELP_UPDATED,
    listed: true,
  },
  about: {
    path: "/about",
    title: `About ${SITE_NAME}, online ordering for restaurants`,
    description: `What ${SITE_NAME} is, who it is for and what it is not: websites with online ordering for restaurants, with no commission on food.`,
    updated: "2027-01-01",
    listed: true,
    ownPicture: true,
  },
  contact: {
    path: "/contact",
    title: `Contact ${SITE_NAME}`,
    description: `How to reach ${SITE_NAME}: one email address for a demo, prices, starting out and help with your restaurant’s site.`,
    updated: "2027-01-01",
    listed: true,
  },
  privacy: {
    path: "/privacy",
    title: `Privacy Policy · ${SITE_NAME}`,
    description: `What ${SITE_NAME} learns about visitors to this website, the cookies in use, and how to ask about your details.`,
    updated: "2027-01-01",
    listed: true,
  },
  terms: {
    path: "/terms",
    title: `Terms and Conditions · ${SITE_NAME}`,
    description: `The terms for using the ${SITE_NAME} website: prices, examples, articles and who owns what.`,
    updated: "2027-01-01",
    listed: true,
  },
  partnerTerms: {
    path: "/partner-terms",
    title: `Partner Terms and Conditions · ${SITE_NAME}`,
    description: `The terms for restaurants that use ${SITE_NAME}: plans and fees, card payments, duties on both sides, and ending the agreement.`,
    updated: "2027-01-01",
    listed: true,
  },
  booked: {
    path: "/demo/booked",
    title: `Demo booked · ${SITE_NAME}`,
    description: `The day and time of your ${SITE_NAME} demo call.`,
    updated: "2027-01-01",
    listed: false,
  },
} as const satisfies Record<string, PageInfo>;

export type PageId = keyof typeof PAGES;

/** The metadata for one page: its title, description, address and social tags. */
export const pageMetadata = (id: PageId, env: Env = process.env): Metadata =>
  metadataFor(PAGES[id], env);

/** The same for an article, with its days. */
export function articleMetadata(
  id: ArticleId,
  env: Env = process.env,
): Metadata {
  const article = ARTICLES[id];
  const metadata = metadataFor(
    {
      path: articlePath(article),
      title: withName(article.title),
      description: article.description,
      updated: article.updated,
      listed: true,
      ownPicture: true,
    },
    env,
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.published,
      modifiedTime: article.updated,
    },
  };
}

/** As much of a text as a search result shows, cut between two words. */
const shortened = (text: string) =>
  text.length <= DESCRIPTION_LIMIT
    ? text
    : `${text.slice(0, DESCRIPTION_LIMIT - 1).replace(/\s+\S*$/, "")}…`;

/** The title with the name after it, where there is room. */
const withName = (title: string) => {
  const named = `${title} · ${SITE_NAME}`;
  return named.length <= TITLE_LIMIT ? named : title;
};

/** An article of the help center. */
export const helpMetadata = (
  { slug, title, answer }: HelpArticle,
  env: Env = process.env,
): Metadata =>
  metadataFor(
    {
      path: helpPath(slug),
      title: withName(title),
      description: shortened(plain(answer)),
      updated: HELP_UPDATED,
      listed: true,
    },
    env,
  );

/** A topic of the help center. */
export const topicMetadata = (
  topic: TopicId,
  env: Env = process.env,
): Metadata =>
  metadataFor(
    {
      path: topicPath(topic),
      title: `${TOPICS[topic].name} · ${SITE_NAME} help`,
      description: shortened(
        inTopic(topic)
          .map(({ title }) => title)
          .join(" "),
      ),
      updated: HELP_UPDATED,
      listed: true,
    },
    env,
  );

/** The picture shown when a page is passed on: its own where it has one, or the site's. */
const sharePicture = ({ path, title, ownPicture }: PageInfo) => ({
  url: `${ownPicture ? path : ""}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: ownPicture ? title : SOCIAL_IMAGE_ALT,
});

function metadataFor(page: PageInfo, env: Env): Metadata {
  const indexed = page.listed && searchAllowed(env);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    robots: indexed
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      url: page.path,
      images: [sharePicture(page)],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [sharePicture(page)],
    },
  };
}

/** The page shown for an address that is not there. It has no address of its own. Next.js keeps it out of search itself. */
export const NOT_FOUND_METADATA: Metadata = {
  title: { absolute: `Page not found · ${SITE_NAME}` },
  description: "This page is not here.",
};

/**
 * What every page shares: the address that relative links in the tags are made
 * absolute with. The site is live once search engines are let in, and a build
 * for that fails while a claim is still waiting to be true.
 */
export function baseMetadata(
  env: Env = process.env,
  claims: Claim[] = CLAIMS,
): Metadata {
  const waiting = claimsStoppingLaunch(claims);
  if (searchAllowed(env) && waiting.length > 0)
    throw new Error(
      `The site cannot go live while these claims are waiting: ${waiting.map((claim) => claim.id).join(", ")}. See src/content/claims.ts.`,
    );
  return { metadataBase: new URL(siteUrl(env) ?? LOCAL_SITE_URL) };
}

/**
 * The crawlers that find and read pages to answer a person's question, by the
 * names their owners publish, read on January 1, 2027:
 * ChatGPT  https://developers.openai.com/api/docs/bots
 * Claude   https://support.claude.com/en/articles/8896518
 * They follow the rule for everyone as it is. Naming them keeps them let in
 * if that rule is ever made stricter.
 */
export const ANSWER_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
];

/** robots.txt: everyone stays out until launch. One setting lets them in. */
export function robotsRules(env: Env = process.env): MetadataRoute.Robots {
  if (!searchAllowed(env)) return { rules: { userAgent: "*", disallow: "/" } };
  const rule = {
    allow: "/",
    disallow: Object.values(PAGES)
      .filter((page: PageInfo) => !page.listed)
      .map((page) => page.path),
  };
  return {
    rules: [
      { userAgent: "*", ...rule },
      { userAgent: ANSWER_CRAWLERS, ...rule },
    ],
    sitemap: `${siteUrl(env)}/sitemap.xml`,
  };
}

/** The sitemap: every listed page, with the site's address from the one setting. */
export function sitemapEntries(env: Env = process.env): MetadataRoute.Sitemap {
  const base = siteUrl(env) ?? LOCAL_SITE_URL;
  return [
    ...Object.values(PAGES)
      .filter((page: PageInfo) => page.listed)
      .map((page) => ({
        url: `${base}${page.path}`,
        lastModified: page.updated,
      })),
    ...Object.values(ARTICLES).map((article) => ({
      url: `${base}${articlePath(article)}`,
      lastModified: article.updated,
    })),
    ...[
      ...(Object.keys(TOPICS) as TopicId[])
        .filter((topic) => inTopic(topic).length > 0)
        .map(topicPath),
      ...HELP.map(({ slug }) => helpPath(slug)),
    ].map((path) => ({ url: `${base}${path}`, lastModified: HELP_UPDATED })),
  ];
}
