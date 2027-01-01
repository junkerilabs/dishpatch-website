import {
  LATER_MONTHLY_CENTS,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PROCESSING_LABEL,
  price,
  SETUP_CENTS,
  usd,
} from "@/lib/pricing";
import { ARTICLES, articlePath } from "./articles";
import { CLAIMS, type Claim } from "./claims";
import { PAGES } from "./pages";
import { CONTACT_EMAIL, SITE_NAME, TAGLINE } from "./site";
import { searchAllowed, siteUrl } from "./site-settings";

type Env = Record<string, string | undefined>;
type Page = { path: string; title: string; description: string };

/** What the product does, in sentences the pages use too. Each is a claim in claims.ts. */
const FACTS = [
  `${SITE_NAME} builds an independent restaurant its own website with pickup and delivery ordering, a rewards program, and a live list of orders for the kitchen.`,
  "No plan takes a commission on your food.",
  "Card payments are taken through your own Stripe account and paid out to your bank by Stripe.",
  "Keep the POS you already have: there is nothing to rip out or replace.",
  "It is not a marketplace.",
  "It does not list you beside other restaurants, and it has no drivers to send.",
  "It works for one location or several.",
  "There is no self sign-up form: we create your restaurant’s account, build your site and hand you the admin once it is set up.",
];

/** The facts whose claim has been checked. A waiting one is left out until it holds. */
export const provenFacts = (
  facts: string[] = FACTS,
  claims: Claim[] = CLAIMS,
) =>
  facts.filter((fact) =>
    claims.some(
      (claim) => claim.status !== "waiting" && claim.says.includes(fact),
    ),
  );

/**
 * /llms.txt: what the site is, for a program that answers questions about it.
 * The form is the one at llmstxt.org. Everything in it comes from the pages'
 * own content, so it cannot say more than they do. Null while search engines
 * are kept out: then the file does not exist.
 */
export function llmsText(env: Env = process.env): string | null {
  if (!searchAllowed(env)) return null;
  const link = ({ path, title, description }: Page) =>
    `- [${title.replace(` · ${SITE_NAME}`, "")}](${siteUrl(env)}${path}): ${description}`;
  const later =
    LATER_MONTHLY_CENTS === null
      ? ""
      : ` for early adopters, who keep that price for as long as they stay. ${price(LATER_MONTHLY_CENTS)} a month after the early adopter offer ends`;
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${TAGLINE}`,
    "",
    "For owners of small, independent restaurants.",
    "",
    "## What it is",
    "",
    ...provenFacts().map((fact) => `- ${fact}`),
    "",
    "## Prices",
    "",
    "In US dollars, for one location.",
    "",
    `- Pay per order: no monthly fee. The guest pays a ${usd(ORDER_FEE_CENTS)} service fee on a card order. Set-up is ${price(SETUP_CENTS.payPerOrder)}, once.`,
    `- Monthly: ${price(PLAN_CENTS.monthly)} a month${later}. No order fee and no set-up fee.`,
    `- On each plan: ${PROCESSING_LABEL} card processing, charged by Stripe.`,
    "",
    "## Pages",
    "",
    ...Object.values(PAGES)
      .filter((page) => page.listed)
      .map(link),
    "",
    "## Articles",
    "",
    ...Object.values(ARTICLES).map((article) =>
      link({ ...article, path: articlePath(article) }),
    ),
    "",
    "## Contact",
    "",
    `- ${CONTACT_EMAIL}`,
    "",
  ].join("\n");
}
