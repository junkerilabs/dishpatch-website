import { CHOWNOW, LIGHTSPEED, OWNER, TOAST } from "@/lib/market";
import {
  LATER_MONTHLY_CENTS,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PROCESSING_LABEL,
  percent,
  price,
  SETUP_CENTS,
  usd,
} from "@/lib/pricing";
import { SITE_NAME } from "./site";
import type { SourceId } from "./sources";

// One page for each company an owner weighs us against. Rules for this file:
// only what the other company publishes itself, with the page and the day it
// was read; what it does better is said first and plainly; nothing about it
// that its own pages do not say.

type Row = { what: string; us: string; them: string };

export type Comparison = {
  slug: string;
  /** The other company's name, as it writes it. */
  name: string;
  title: string;
  description: string;
  /** In two sentences: which one is for whom. */
  short: string;
  rows: Row[];
  /** What the other one has and we do not. */
  theyHave: string[];
  /** When to choose the other one, and when to choose us. */
  chooseThem: string;
  chooseUs: string;
  sources: SourceId[];
};

const OUR_PRICE = `${price(PLAN_CENTS.monthly)} a month for early adopters${
  LATER_MONTHLY_CENTS === null ? "" : `, ${price(LATER_MONTHLY_CENTS)} later`
}. Or no monthly price on Pay per order.`;
const OUR_GUESTS = `Nothing on Monthly. ${usd(ORDER_FEE_CENTS)} a card order on Pay per order.`;
const OUR_SETUP = `None on Monthly. ${price(SETUP_CENTS.payPerOrder)} once on Pay per order.`;
const OUR_TERM = "Month to month";
const NOT_LISTED = "Not on its price page";

export const COMPARISONS = {
  owner: {
    slug: "owner",
    name: OWNER.name,
    title: `${SITE_NAME} or ${OWNER.name}: prices side by side`,
    description: `What ${OWNER.name} and ${SITE_NAME} charge a restaurant and its guests, a month worked out on both, and what ${OWNER.name} has that we do not.`,
    short: `Both build you a website with ordering and rewards, and neither is a marketplace. ${OWNER.name} does more marketing for you. ${SITE_NAME} costs less, and on Monthly your guests pay no fee.`,
    rows: [
      {
        what: "Monthly price",
        us: OUR_PRICE,
        them: `${price(OWNER.flexCents)} and ${percent(OWNER.flexPercent)} of each order, or ${price(OWNER.flatCents)} flat`,
      },
      {
        what: "Your guests pay",
        us: OUR_GUESTS,
        them: `${percent(OWNER.guestPercent)} of each order, on both plans`,
      },
      { what: "Set-up", us: OUR_SETUP, them: "Included" },
      {
        what: "Card processing",
        us: `${PROCESSING_LABEL}, charged by Stripe`,
        them: NOT_LISTED,
      },
      { what: "Contract", us: OUR_TERM, them: "Month to month" },
    ],
    theyHave: [
      "A mobile app with your restaurant’s name on it",
      "Email and text campaigns that run by themselves",
      "Pages made for search engines, written for you",
      "Catering orders with their own menu",
      "Support around the clock",
    ],
    chooseThem: `Choose ${OWNER.name} if you want marketing run for you, an app of your own or catering, and your online sales are large enough to carry the price.`,
    chooseUs: `Choose ${SITE_NAME} if you want your own ordering site at a lower price, and no percentage on your guests’ bill.`,
    sources: ["owner"],
  },
  chownow: {
    slug: "chownow",
    name: CHOWNOW.name,
    title: `${SITE_NAME} or ${CHOWNOW.name}: prices side by side`,
    description: `What ${CHOWNOW.name} and ${SITE_NAME} charge a restaurant, which plan includes rewards, and what ${CHOWNOW.name} has that we do not.`,
    short: `Both let guests order from you with no commission. ${CHOWNOW.name} connects to many tills and can send a driver. ${SITE_NAME} includes the rewards program at a lower monthly price.`,
    rows: [
      {
        what: "Monthly price",
        us: OUR_PRICE,
        them: `${CHOWNOW.plans.map((plan) => price(plan.monthlyCents)).join(", ")}, or less if you pay by the year. A limited offer starts at ${price(CHOWNOW.liteCents)}.`,
      },
      {
        what: "Rewards program",
        us: "In every plan",
        them: `From ${price(CHOWNOW.plans[0].monthlyCents)}. Not in the ${price(CHOWNOW.liteCents)} offer.`,
      },
      {
        what: "Set-up",
        us: OUR_SETUP,
        them: `${price(CHOWNOW.setupCents[0])} to ${price(CHOWNOW.setupCents[1])}`,
      },
      {
        what: "Card processing",
        us: `${PROCESSING_LABEL}, charged by Stripe`,
        them: CHOWNOW.processing,
      },
      { what: "Your guests pay", us: OUR_GUESTS, them: NOT_LISTED },
      {
        what: "Delivery",
        us: "Your own drivers",
        them: `Your own, or a driver from ${usd(CHOWNOW.driverCents)} an order`,
      },
    ],
    theyHave: [
      "Connections to more than thirty tills",
      "Drivers you can call when yours are busy",
      "A mobile app with your restaurant’s name on it",
      "Email and text campaigns",
      "Support around the clock",
    ],
    chooseThem: `Choose ${CHOWNOW.name} if orders must land in the till you have, or you need drivers. Its ${price(CHOWNOW.liteCents)} offer is also cheaper than ours if you can do without rewards.`,
    chooseUs: `Choose ${SITE_NAME} if you want rewards included, no set-up fee on Monthly, and a site built around your restaurant.`,
    sources: ["chownow", "chownowLite"],
  },
  toast: {
    slug: "toast",
    name: TOAST.name,
    title: `${SITE_NAME} beside ${TOAST.name}: add ordering, keep your till`,
    description: `${TOAST.name} is a till with online ordering, ${SITE_NAME} is an ordering site that leaves your till alone. What each one costs and when to pick which.`,
    short: `These are two different things. ${TOAST.name} is a full point of sale that can also take online orders. ${SITE_NAME} is your own ordering website, and the till you have stays where it is.`,
    rows: [
      {
        what: "What it is",
        us: "An ordering website with rewards",
        them: "A point of sale, with ordering as a part of it",
      },
      {
        what: "Monthly price",
        us: OUR_PRICE,
        them: `From nothing on the Starter Kit, from ${price(TOAST.posCents)} on Point of Sale`,
      },
      {
        what: "Online ordering",
        us: "In every plan",
        them: "In the Starter Kit. No price is listed for the other plans.",
      },
      {
        what: "Hardware",
        us: "A browser or tablet you have, and a kitchen printer",
        them: "The Starter Kit comes with one terminal",
      },
      {
        what: "Contract",
        us: OUR_TERM,
        them: `Typically ${TOAST.termMonths} months, then a year at a time`,
      },
    ],
    theyHave: [
      "The whole till: counter, tables, staff and payroll",
      "Online orders and counter orders in one system",
      "Hardware that comes with it",
      "Support around the clock by chat",
    ],
    chooseThem: `Choose ${TOAST.name} if you are opening, or need a new till anyway. One system for everything is simpler than two.`,
    chooseUs: `Choose ${SITE_NAME} if your till does its job and all you are missing is a way for guests to order from you online.`,
    sources: ["toast", "toastVsLightspeed"],
  },
  lightspeed: {
    slug: "lightspeed",
    name: LIGHTSPEED.name,
    title: `${SITE_NAME} beside Lightspeed: add ordering, keep your till`,
    description: `Lightspeed Restaurant is a till with online ordering, ${SITE_NAME} is an ordering site that leaves your till alone. What each costs and when to pick which.`,
    short: `These are two different things. ${LIGHTSPEED.name} is a point of sale that can also take online orders. ${SITE_NAME} is your own ordering website, and the till you have stays where it is.`,
    rows: [
      {
        what: "What it is",
        us: "An ordering website with rewards",
        them: "A point of sale, with ordering as a part of it",
      },
      {
        what: "Monthly price",
        us: OUR_PRICE,
        them: `${LIGHTSPEED.planCents.map(price).join(", ")}, or a quote for larger groups`,
      },
      {
        what: "Online ordering",
        us: "In every plan",
        them: "In all three plans",
      },
      {
        what: "Rewards program",
        us: "In every plan",
        them: NOT_LISTED,
      },
      {
        what: "Kitchen screen",
        us: "The live orders list, in a browser",
        them: `${price(LIGHTSPEED.kitchenScreenCents)} a month for each screen`,
      },
    ],
    theyHave: [
      "The whole till: counter, tables and staff",
      "Online orders and counter orders in one system",
      "Table reservations, as an extra",
    ],
    chooseThem:
      "Choose Lightspeed if you need a till as well, above all for table service. Online ordering is then already in the price.",
    chooseUs: `Choose ${SITE_NAME} if your till does its job and all you are missing is a way for guests to order from you online, with rewards.`,
    sources: ["lightspeed"],
  },
} as const satisfies Record<string, Comparison>;

export type ComparisonId = keyof typeof COMPARISONS;

export const comparisonPath = ({ slug }: { slug: string }) => `/vs/${slug}`;
