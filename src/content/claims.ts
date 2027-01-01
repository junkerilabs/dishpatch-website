// Every sentence on the site, and where it was checked.
//
// A sentence that says what Dishpatch does, costs or promises is a claim. Each
// claim below has a status and a source. `claims.test.tsx` reads every page and
// fails when a sentence is on the site and not in this file, or in this file
// and no longer on the site. So a new claim cannot be added without a source.
//
// The test reads each page as it is served. Text that appears only after a
// click or a load in the browser is not read.
//
// Figures are written as "#": a price before "per card order" reads
// "$# per card order" here. The figures themselves come from src/lib/pricing.ts and are tested there.
//
// The backend's own repository could not be opened when this list was made.
// The sources are the build brief, which was read from the backend's code and
// contract on 2026-12-23, and Jira card DWEB-22, checked against the contract
// on 2026-12-24. Anything neither of them covers is marked "waiting".

import { FLAT_PLAN_NAMES, OFFER_ANNUAL } from "../lib/pricing.ts";
import { SHOW_COST_STRIP, SITE_NAME } from "./site.ts";

export type ClaimStatus =
  /** Checked, and it holds. */
  | "true"
  /** It did not hold as first written. The site now says what does hold. */
  | "changed"
  /** Not true yet, or not checked. Must not be on the site at launch unless Manish says so. */
  | "waiting";

export type Claim = {
  id: string;
  status: ClaimStatus;
  /** Where it was checked. */
  source: string;
  /** The sentences on the site that make this claim, word for word, figures as "#". */
  says: string[];
  /** For "changed": what the site said before. */
  was?: string;
  /** For "waiting": what has to happen first. */
  waitsFor?: string;
  /** Set to true by Manish to let a waiting claim stay on the site at launch. */
  allowedAtLaunch?: boolean;
  note?: string;
};

const BRIEF = "docs/dishpatch-build/README.md in makalu-web/frontend-next";
const HAS = `${BRIEF}, section 4 “What the backend gives you today”`;
const LACKS = `${BRIEF}, section 5 “What the backend does not have yet”`;
const DECIDED = `${BRIEF}, section 3 “Decisions Manish has made”`;
const PLAN = "docs/DISHPATCH_UI_PLAN.md in makalu-web/frontend-next, section 6";
const CARD =
  "Jira DWEB-22, checked against the backend's contract on 2026-12-24";
const CHECKLIST =
  "Manish’s checklist for the website and his messages after it, January 1, 2027";
const PRICES = `src/lib/pricing.ts. Prices from ${CHECKLIST}; fees as seeded in the backend (${HAS}, Fees)`;
const NOT_CHECKED =
  "A check against the running backend and the new storefront. Neither the brief nor DWEB-22 covers it.";

export const CLAIMS: Claim[] = [
  // ── What Dishpatch is ────────────────────────────────────────────────────
  {
    id: "what-it-is",
    status: "true",
    source: `${BRIEF}, the opening, and ${HAS}`,
    says: [
      "Online ordering on your own website.",
      `${SITE_NAME} builds an independent restaurant its own website with pickup and delivery ordering, a rewards program, and a live list of orders for the kitchen.`,
      "A site your guests can order from",
      "Every order in one list",
      "Rewards and promo codes that bring guests back",
      "Behind each one are the same ordering, rewards and admin.",
    ],
  },
  {
    id: "no-commission",
    status: "true",
    source: PRICES,
    says: [
      "No commission.",
      ...(SHOW_COST_STRIP ? ["commission on your food"] : []),
      "No plan takes a commission on your food.",
    ],
  },
  {
    id: "guests-pay-the-restaurant",
    status: "true",
    source: `${HAS}: Stripe Connect onboarding; card payments are taken on the restaurant's connected Stripe account`,
    says: [
      "Who does the guest pay, and how do I get the money?",
      "Guests pay you directly.",
      "Card payments go to your own Stripe account.",
      "Payouts through your own Stripe account.",
      "Connect a Stripe account so card payments reach your bank.",
      "Card payments are taken through your own Stripe account and paid out to your bank by Stripe.",
      "Stripe pays out to your bank account.",
    ],
  },
  {
    id: "order-stays-with-the-restaurant",
    status: "true",
    source: `${HAS}, Ordering: an order is placed with one location of one restaurant`,
    says: ["The order goes to your kitchen and nowhere else."],
  },

  // ── Ordering ─────────────────────────────────────────────────────────────
  {
    id: "storefront-layout",
    status: "waiting",
    source: "The storefront boards. The new storefront is being built.",
    waitsFor:
      "The new storefront, checked on a phone and a laptop. Its real screenshots came with DWEB-21.",
    says: [
      "Menu first, three steps to pay, and it reads the same on a phone as on a laptop.",
    ],
  },
  {
    id: "pickup-and-delivery",
    status: "true",
    source: `${HAS}, Ordering: an order is pickup or delivery, with tip, coupon code, points and a note. ${PLAN}: modifier groups`,
    says: [
      "Pickup and delivery, item options, notes for the kitchen and tips.",
      "Promo codes, rewards and tips at checkout",
      "Guests who choose pickup collect at the counter.",
    ],
  },
  {
    id: "delivery-zones",
    status: "true",
    source: `${CARD}: zones can be a circle or a drawn area. ${PLAN}, N-08: delivery zones as records`,
    note: "A fee and a minimum order for each zone were not confirmed one by one.",
    says: [
      "Pickup and delivery, with your own zones, fees and minimums",
      "You draw the delivery zones and set the fee and minimum order for each one.",
      "Hours, delivery zones and the kitchen printer.",
    ],
  },
  {
    id: "own-drivers",
    status: "waiting",
    source: "Nothing in the brief or DWEB-22 says who delivers.",
    waitsFor: NOT_CHECKED,
    says: [
      `Does ${SITE_NAME} deliver the food?`,
      "Delivery is by your own drivers.",
    ],
  },
  {
    id: "card-and-cash",
    status: "true",
    source: `${HAS}, Ordering: payment method is card online, pay at pickup or cash on delivery`,
    says: [
      "Guests can also pay cash at pickup or on delivery if you allow it.",
    ],
  },
  {
    id: "apple-pay-google-pay",
    status: "waiting",
    source:
      "The brief says the backend returns what Stripe.js needs. It does not name Apple Pay or Google Pay.",
    waitsFor:
      "The new storefront's checkout showing Apple Pay and Google Pay, and the Stripe account having them switched on.",
    says: [
      "Card, Apple Pay or Google Pay, or cash if you allow it",
      "Card, Apple Pay or Google Pay, or cash at pickup and on delivery.",
    ],
  },
  {
    id: "guest-checkout-and-tracking",
    status: "true",
    source: `${HAS}, Ordering: guest details on the order, and guests follow an order by token at /orders/lookup/{token}. ${PLAN}, N-02`,
    note: "The page is refreshed by asking again every few seconds: live updates are not in the contract yet (brief, section 5, row 10).",
    says: [
      "No account needed.",
      "The guest gets a link to follow the order",
      "A page that follows the order from received to ready or delivered.",
      "One button moves an order to its next step, and the guest’s tracking page changes with it.",
      "Do guests need an account?",
      "A guest can check out with a name, an email address and a phone number, and gets a link to follow the order.",
    ],
  },
  {
    id: "guest-accounts",
    status: "true",
    source: `${PLAN}: order history (U4.5) and loyalty (N-11)`,
    says: [
      "Order history and a rewards balance for guests who sign in.",
      "Signing in adds order history and rewards.",
    ],
  },

  // ── The kitchen ──────────────────────────────────────────────────────────
  {
    id: "live-orders-list",
    status: "true",
    source: `${DECIDED}, decision 4: orders in the admin are a list. ${HAS}, Order statuses and Admin: printers. ${PLAN}, N-06: print jobs`,
    says: [
      "Open orders from every location, new ones first, in a browser or on a tablet by the pass.",
      "Every open order in one list, from new to out for delivery, in a browser or on a tablet.",
      "Do I have to change my point of sale?",
      "Keep your current POS.",
      "Keep the POS you already have: there is nothing to rip out or replace.",
      "Orders arrive in a browser or on a tablet, and the ticket prints in the kitchen.",
    ],
  },
  {
    id: "orders-accepted-automatically",
    status: "waiting",
    source: `${CARD}. ${DECIDED}, decision 5. ${LACKS}, row 1: orders start PENDING today`,
    waitsFor: "Backend story KAN-306, automatic acceptance.",
    says: [
      "Orders are accepted as they come in, and a ticket prints in the kitchen.",
      "Orders are accepted as they come in, and each one prints a ticket in the kitchen.",
    ],
  },
  {
    id: "pause-orders",
    status: "true",
    source: `${HAS}, Admin: closure. ${PLAN}, N-07: temporary closure`,
    says: ["When the kitchen is behind, one switch pauses online orders."],
  },
  {
    id: "hours",
    status: "true",
    source: `${HAS}, Admin: hours, special hours, closure`,
    says: [
      "Regular hours, special days, and a switch that pauses online orders.",
    ],
  },
  {
    id: "sold-out",
    status: "waiting",
    source: `${PLAN}, N-09: items can be switched off for one location. Whether an item comes back by itself the next day is not stated`,
    waitsFor:
      "A check of whether a sold-out item returns the next day by itself. If it does not, drop “for the day”.",
    says: [
      "One switch marks an item sold out for the day.",
      "Switch one item off for the day without touching the rest of the menu.",
    ],
  },

  // ── Rewards and promo codes ──────────────────────────────────────────────
  {
    id: "rewards",
    status: "true",
    source: `${HAS}, Admin: loyalty. ${PLAN}, N-11: loyalty tiers and campaigns`,
    says: [
      "Here they join your rewards, and their next order comes to you.",
      "Points on every order, with tiers for regulars",
    ],
  },
  {
    id: "birthday-points",
    status: "changed",
    source: `${CARD}: a birthday campaign gives points, and no birthday email was found`,
    was: "“A birthday reward that sends itself” and “a birthday reward”.",
    says: [
      "Bonus points on a guest’s birthday",
      "Points, tiers, birthday points, and codes with limits and end dates.",
    ],
  },
  {
    id: "promo-codes",
    status: "true",
    source: `${HAS}, Admin: coupons with stats and export`,
    note: "Limits and end dates on a code were not confirmed field by field.",
    says: [
      "Promo codes with limits and end dates",
      "See which codes were used, and export the list",
    ],
  },

  // ── The admin ────────────────────────────────────────────────────────────
  {
    id: "one-admin",
    status: "true",
    source: `${DECIDED}, decision 6: one admin for every restaurant. ${PLAN}, N-10: staff for each location, invitations and roles`,
    says: [
      "One sign-in for the owner, the manager and the kitchen.",
      "Several locations under one sign-in, with roles for owners, managers and staff.",
      "I have more than one location.",
      "Each location has its own hours, delivery zones, sold-out items and printer.",
      "Guests pick a location first, and you sign in once for all of them.",
      "You sign in once for all of them.",
    ],
  },
  {
    id: "menu",
    status: "true",
    source: `${HAS}, Admin: menu, images. ${PLAN}, N-09 and U6.3: categories, items, modifier groups, choices, availability for each location`,
    says: [
      "Categories, items, option groups and photos.",
      "Categories, items, option groups and photos, per location.",
    ],
  },
  {
    id: "reports",
    status: "changed",
    source: `${CARD}: the reports endpoint returns sales and orders for each day only`,
    was: "“Sales, best sellers, busy hours and how many orders come from regulars, for any period.”",
    note: "The Reports screenshot is the real screen since DWEB-21. It shows busy hours, best sellers and orders from regulars, which the sentence no longer says. Manish decides whether the sentence says more again.",
    says: ["Sales and orders for each day.", "Sales and orders, day by day."],
  },
  {
    id: "payouts",
    status: "changed",
    source: `${CARD} and ${LACKS}, row 6: there is no list of payouts with their orders`,
    was: "“Every payout from Stripe with the orders inside it” and “The Payments screen in the admin lists each payout and the orders inside it.”",
    note: "The Payments screenshot is the real screen since DWEB-21. It lists each payout with its card sales, fees and refunds, read from Stripe, which is more than the sentence says. Manish decides whether the sentence says more again.",
    says: [
      "Menu, reports and payments in the same admin",
      "Each payout is listed in your Stripe account.",
      "When do I get the money from card orders?",
    ],
  },
  {
    id: "refunds",
    status: "waiting",
    source: `${HAS}, Admin: refunds with a quote. A refund of one item is not named there`,
    waitsFor:
      "A check that a refund can be for one item of an order, not only the whole order or an amount.",
    says: [
      "Refund a whole order or a single item.",
      "Refund a whole order or one item.",
    ],
  },

  // ── The website Dishpatch builds ─────────────────────────────────────────
  {
    id: "we-build-the-website",
    status: "true",
    source: `${DECIDED}, decisions 1 and 2: ${SITE_NAME} sells a custom-built website`,
    says: [
      "We build the website.",
      "You run it.",
      "We design the site around your restaurant and hand it over ready to take orders.",
      "We design and build it",
      "From your menu, your photos and your brand color, on your own domain name.",
      "You see it before it goes live.",
      `Designed and built for your restaurant by ${SITE_NAME}, on your own domain name.`,
      "Do I build the website myself?",
      "We design and build it from your menu, your photos and your brand, and you see it before it goes live.",
      "We build it.",
      "We make design changes",
    ],
  },
  {
    id: "not-a-template",
    status: "waiting",
    source: `${DECIDED}, decisions 1 to 3: the site is built from presets over one section library, chosen by ${SITE_NAME}`,
    waitsFor:
      "Manish to confirm the wording. The owner does not pick a template, but the site is built from a set of designs.",
    says: ["You do not pick a template and fill it in."],
  },
  {
    id: "owner-edits-content",
    status: "waiting",
    source: `${DECIDED}, decision 1, and ${LACKS}, rows 2 and 4: the backend has nowhere to store home page sections or content yet, and a pop-up has no type or rule`,
    waitsFor:
      "The backend storing a site's content and sections, and the Website screen in the admin.",
    says: [
      "You keep it current",
      "Change photos, text, sections and pop-ups in the admin.",
      "You change the photos, text and pop-ups.",
      "After that you change photos, text, home page sections and pop-ups yourself in the admin.",
      "You add photos and text, then verify your domain name.",
    ],
  },
  {
    id: "design-change-request",
    status: "waiting",
    source: `${LACKS}, row 3: no endpoint for a note from an owner to ${SITE_NAME}`,
    waitsFor:
      "An endpoint for a design-change note, and the Website screen in the admin.",
    says: [
      "Want a different look?",
      "Send a note from the Website screen and we change it for you.",
      "For a change to the design, send a note from the Website screen and we make it.",
    ],
  },
  {
    id: "own-domain",
    status: "changed",
    source: `${CARD}: only a ${SITE_NAME} operator can add a domain. ${HAS}, Platform: domains verified by a TXT record`,
    was: "“Add the domain in the admin.”",
    says: [
      "Can the site use my own domain name?",
      "We connect your domain with you: you add one TXT record at your domain provider, and the site moves to your domain once the record is found.",
    ],
  },

  // ── Getting an account ───────────────────────────────────────────────────
  {
    id: "no-self-sign-up",
    status: "true",
    source: `${DECIDED}, decision 7. ${HAS}, Platform: only an operator can create a restaurant`,
    says: [
      "You reach out, we open your account and build your site.",
      "How do I get an account?",
      "Book a call.",
      "There is no self sign-up form: we create your restaurant’s account, build your site and hand you the admin once it is set up.",
      "It is also how you get an account: we set it up with you.",
      "If you want to go ahead, we open your account, build your site and set it up with you.",
      "Then we set your account up.",
    ],
  },
  {
    id: "four-jobs",
    status: "waiting",
    source:
      "The home board. The admin's screens are being built in the storefront project.",
    waitsFor:
      "The new admin having a screen for each of the four jobs: menu, payouts, website, and hours with delivery zones and printer.",
    says: ["After that it is four jobs, each on its own screen in the admin."],
  },

  // ── Prices ───────────────────────────────────────────────────────────────
  {
    id: "prices",
    status: "true",
    source: PRICES,
    says: [
      ...(SHOW_COST_STRIP
        ? [
            "to start, with $# per card order",
            "card processing, through Stripe",
          ]
        : []),
      "Start with no monthly fee.",
      "Website, online ordering and rewards from $# a month for early adopters.",
      "No #% guest fee.",
      "Nothing to pay each month, and no contract.",
      "You pay the set-up once.",
      "Your guest pays a $# service fee on a card order",
      "#% + #¢ card processing, charged by Stripe, on each plan.",
      "The $# is added to the guest’s bill as a service fee on card orders.",
      "Cash orders carry no fee and no card processing.",
      "Or pay a flat price, with no order fee",
      "#% + #¢ card processing",
      "No order fee for you or your guests",
      ...(OFFER_ANNUAL ? ["$# less a year than paying monthly"] : []),
      "$# a month after the early adopter offer ends.",
      "Early adopters keep $# for as long as they stay.",
      "Monthly is counted at the early adopter price.",
      "Card processing is Stripe’s charge on card payments, the same on every plan, taken before the payout reaches your bank.",
      "Additional card processing fees may apply.",
      "Who pays the $# order fee?",
      "On Pay per order, the guest.",
      "It shows as a service fee line at checkout on orders paid by card; cash orders carry none.",
      `On ${FLAT_PLAN_NAMES} there is no order fee, so your guests see no service fee at all.`,
    ],
  },
  {
    id: "plans-have-everything",
    status: "true",
    source: `${BRIEF}, section 3: every plan, Pay per order too, gets a website built by ${SITE_NAME}`,
    says: [
      "Every plan has all of it.",
      "Plans differ in how you pay, not in what you get.",
      "The plans differ in how you pay.",
      "Nothing below is an add-on, and no plan leaves any of it out.",
    ],
  },
  {
    id: "switching-plans",
    status: "waiting",
    source: `${HAS}, Fees and Platform: a flat plan gives a location its own fee tier, set by an operator. In the backend a plan’s price is “per location and billing period” and each location has its own subscription (Plan.java, V427), read on 2027-01-01`,
    waitsFor:
      "Manish to confirm the terms: switching at any time, stopping Monthly at any time, and one plan for each location.",
    says: [
      "Switch when it pays to.",
      `Switch to ${FLAT_PLAN_NAMES.replace(" and ", " or ")} whenever you like.`,
      "Billed each month.",
      "Stop whenever you like.",
      "Can I start on Pay per order and switch later?",
      "Yes, at any time.",
      "Prices are for one location.",
      "I have several locations.",
      "What do I pay?",
      "Each location is on its own plan, and they do not have to match.",
      "Prices are for one location, and each location is on its own plan.",
    ],
  },
  {
    id: "annual-and-set-up-fee",
    status: "waiting",
    source: `${LACKS}, row 11: annual billing paid up front was not found in the plan model, and the set-up fee is charged outside the product`,
    waitsFor:
      "Manish to confirm how Annual and the set-up fee are billed until the backend has them.",
    says: [
      ...(OFFER_ANNUAL ? ["One year paid up front: $#."] : []),
      "The $# set-up fee on Pay per order is paid once and is not in these sums.",
      "What does the $# set-up fee cover?",
      "We open your account, build your website and set everything up with you: menu, payouts, domain and kitchen printer.",
      "It is charged once, on Pay per order.",
      `The same work is done on ${FLAT_PLAN_NAMES}, with no set-up fee.`,
    ],
  },
  {
    id: "which-plan-costs-least",
    status: "true",
    source:
      "src/lib/pricing.ts: planCosts, lowestPlans, planVerdict and breakEvenOrders, each with unit tests",
    says: [
      "It depends on how many card orders you take.",
      `On Pay per order your guests cover the cost; on ${FLAT_PLAN_NAMES} you do.`,
      "At this volume Pay per order costs least each month, and your guests pay all of it.",
      "At this volume a flat plan costs less in all than Pay per order once the $# your guests would pay in fees is counted, and their bill has no service fee on it.",
      `Monthly passes Pay per order at # card orders a month${OFFER_ANNUAL ? ", and Annual at #" : ""}.`,
      "A flat plan costs less in all once the fees your guests pay in a month come to more than the plan.",
      "The table above shows where that point is.",
    ],
  },

  // ── The marketplace comparison ───────────────────────────────────────────
  {
    id: "marketplace-commission",
    status: "waiting",
    source: `${BRIEF}, section 3: the comparison’s three commission choices`,
    note: "One large app’s own price page lists the same three rates for delivery, with card processing inside, and a lower one for pickup (merchants.doordash.com/en-US/pricing, read on 2027-01-01).",
    waitsFor: "Manish to confirm the figures.",
    says: [
      "On a marketplace the guest belongs to the app.",
      `A marketplace also brings new guests and drivers; ${SITE_NAME} is for the guests who already know your name.`,
    ],
  },
  {
    id: "typical-competitor",
    status: "true",
    source:
      "The company’s own price page, www.owner.com/pricing, read on 2027-01-01: a monthly price, a restaurant fee and a guest fee on each order, as in COMPETITOR in src/lib/pricing.ts, with set-up included. It is not named on the site",
    note: "Its price page does not give a card processing rate. The page counts the same rate as ours and says so.",
    says: [
      "$# a month and #% of sales",
      "Every order is counted as a card order, with the same card processing rate outside the marketplace.",
      "The typical competitor is a company that builds restaurant websites, at its published price on January #, #, when its guests also paid #%.",
    ],
  },
  {
    id: "marketplace-ads",
    status: "waiting",
    source: `${BRIEF}, section 3: the two “ads and promotions” options above “None” are placeholders`,
    waitsFor: "Manish to confirm the two figures.",
    says: ["What you spend on its ads"],
  },
  {
    id: "comparison-sums",
    status: "true",
    source:
      "src/lib/pricing.ts: monthColumns and ordersToCoverMonthly, each with unit tests",
    says: [
      "What a month of orders costs you",
      "At #% marketplace commission and a $# order, the Monthly plan at the early adopter price of $# pays for itself in about # orders a month.",
      "At # orders it leaves you $# more each month than the marketplace.",
      "Tax and tip are left out.",
    ],
  },

  // ── The demo call ────────────────────────────────────────────────────────
  {
    id: "demo-call",
    status: "waiting",
    source: `The demo board. ${LACKS}, row 12: “Book a demo” has no endpoint`,
    waitsFor:
      "Manish to choose where bookings go and to confirm the call: its length, that it is by video, and what is shown.",
    says: [
      "A #-minute call with someone who knows the product.",
      "We walk through a restaurant’s site, live orders and the admin, and answer what you ask.",
      "Bring a month of your own order numbers to a #-minute call and we will work it out with you.",
      "A #-minute video call with someone who knows the product.",
      "A restaurant’s site, an order from checkout to the kitchen ticket, and the admin.",
      "The admin’s Today screen, shown on the call",
      "Fill in your answers and send it, and we write back to set the time.",
    ],
  },

  // ── The calculator page, About, Contact and the blog ─────────────────────
  {
    id: "delivery-app-rates",
    status: "true",
    source:
      "Each app’s own price page, listed with the day it was read in src/content/sources.ts; the rates are in src/lib/market.ts",
    says: [
      "Card processing is #% + #¢ on each order, Stripe’s published rate.",
      "A marketplace is shown with it inside the commission, as DoorDash counts it.",
      "What DoorDash, Uber Eats and Grubhub charge a restaurant, what that comes to on one order and in a month, and how to find your own real rate.",
      "DoorDash, pricing for restaurants, read January #, #",
      "Uber Eats, pricing for restaurants, read January #, #",
      "Stripe, payments pricing, read January #, #",
      "Every figure has its source under the article.",
    ],
  },
  {
    id: "calculator-sums-explained",
    status: "true",
    source: "src/lib/pricing.ts: monthColumns, shareCents, processingFeeCents",
    says: [
      "The app’s share is your orders, times the average order, times the commission.",
      "At #%, a $# order costs you $#.",
      "On a $# order that is $#.",
      "Set-up is paid once, so it has its own line and is never in the month.",
      "Our commission calculator does it with your own numbers.",
    ],
  },
  {
    id: "who-it-is-for",
    status: "true",
    source: `${HAS}, Ordering: pickup and delivery. Own drivers, several locations and keeping the POS are the claims “own-drivers”, “one-admin” and “live-orders-list”`,
    says: [
      "Independent restaurants that take pickup orders, deliver with their own drivers, or do both.",
      "It works for one location or several.",
      "It is not a marketplace.",
      "It does not list you beside other restaurants, and it has no drivers to send.",
      "A delivery app does both, and you can keep one beside your own site.",
      "It does not ask you to change your POS.",
      "Keep the one you already have: there is nothing to rip out or replace.",
      "The site is on your own domain name, with your menu, your photos and your brand color.",
      "Every price is on the pricing page: the plans, the set-up, what your guests pay, and what Monthly costs once the early adopter offer ends.",
      "The prices are on our pricing page, and the rest you can ask on a call.",
      "It has your order, and it took your payment.",
    ],
  },
  {
    id: "comparisons",
    status: "true",
    source:
      "Each company’s own pages, listed with the day they were read in src/content/sources.ts; the figures are in src/lib/market.ts. What we do not have yet is item 12 of Manish’s checklist",
    note: "Manish decides whether pages that name other companies go online.",
    says: [
      "Prices from each company’s own pages, with the day we read them, and what each one does better than we do.",
      `${SITE_NAME} costs less, and on Monthly your guests pay no fee.`,
      `${SITE_NAME} includes the rewards program at a lower monthly price.`,
      `${SITE_NAME} is your own ordering website, and the POS you have stays where it is.`,
      "Card processing comes on top on every line, and so does our set-up fee on Pay per order, which is paid once.",
      "We are not connected to it, and it has not reviewed this page.",
      `Choose ${SITE_NAME} if you want your own ordering site at a lower price, and no percentage on your guests’ bill.`,
      `Choose ${SITE_NAME} if you want rewards included, no set-up fee on Monthly, and a site built around your restaurant.`,
      `Choose ${SITE_NAME} if your POS does its job and all you are missing is a way for guests to order from you online.`,
      `Choose ${SITE_NAME} if your POS does its job and all you are missing is a way for guests to order from you online, with rewards.`,
    ],
  },
  {
    id: "design-changes-by-us",
    status: "waiting",
    source: `${DECIDED}, decision 1. The same promise as “design-change-request”, without the screen`,
    waitsFor:
      "Manish to confirm that design changes are part of every plan, and the owner being able to edit the site.",
    says: [
      "After that you run it yourself, and we make the design changes you ask for.",
    ],
  },
];

/** Sentences that say nothing about what Dishpatch does, costs or promises. */
export const NOT_CLAIMS: { why: string; says: string[] }[] = [
  {
    why: "A label on a sample picture. The picture is marked as a sample.",
    says: [
      "Namche Kitchen, a sample restaurant",
      "Pizza, burgers and sandwiches",
      "Three sample restaurants.",
    ],
  },
  {
    why: "A heading, a label or the name of a control.",
    says: [
      "Rewards and promo codes",
      "Commission you pay a marketplace",
      "You pay in a month",
      "Guests pay in fees",
      `${SITE_NAME}, Pay per order`,
      "Guests pay the order fee",
      "Commission on each order",
      "set by the app",
      "Set hours and switch on",
      "Then take orders.",
      "Link to this question",
      "Which plan costs least",
      "Card orders a month",
      "What each plan costs in a month at # card orders",
      "# card orders a month",
      "Your guests pay in fees",
      "Have a look around before the call",
      "A restaurant’s ordering page",
    ],
  },
  {
    why: "A call to act or a pointer to another part of the site.",
    says: [
      "Put in your own month and compare.",
      "Everything in each plan",
      "Choose Pay per order",
      "See pricingBook a demo",
      "Reach out to get set up",
      "Not answered here?",
      "Ask on a call.",
      "Does that work?",
      "See it running before you decide",
      "Book a demoSee pricing",
      "Start on Pay per order",
      "How these costs compare with a marketplace app is on the home page.",
      "Not sure which plan fits?",
      "Book a demoSee the product",
      "Your menu, and your questions about delivery, payouts or your current set-up.",
    ],
  },
  {
    why: "It says what this page or form is doing, not what the product does.",
    says: [
      "The button opens an email with our questions in it.",
      "Nothing opened?",
      "Email us to book",
      "Best email to reach you",
      "Online orders today (We do not take them yet / Marketplace apps only / Our own website / Both)",
      "Days and times that suit you (Eastern time)",
      "Write to hello@heyord.com yourself and tell us:",
      "This is an example month.",
      "Changing it needs JavaScript.",
      "No call is booked from this page yet",
      "This page shows your call right after you book it.",
      "You can ask for one on the Book a demo page.",
      "What your guests would see and tap.",
      "Where the kitchen sees each order and moves it along.",
      "Where you add items, options and photos.",
    ],
  },
  {
    why: "The name or the summary of an article or a page.",
    says: [
      "Delivery app commission calculator",
      "How the sums work",
      "What delivery app commission really costs a restaurant",
      "How to take orders on your own restaurant website",
      "What to decide before you switch it on, the test orders to place first, how to bring guests to it, and what to ask anyone who sells it to you.",
      "Phone orders with fewer mistakes",
      "A script for taking an order by phone, an order sheet to copy, and what to do about allergies, card numbers and the Friday rush.",
      "Short guides to orders, apps and the phone.",
      "Who it is for",
      "What it is not",
      "What we hold to",
      "What to write about",
    ],
  },
  {
    why: "It tells the reader what to do on this page, or where to go from it.",
    says: [
      `Type in your orders and see what a month costs on a delivery app, on a typical ordering website and on ${SITE_NAME}.`,
      "Ads are counted as a share of sales, because that is how you can read them off a statement.",
      "Not sure which commission is yours?",
      "Divide what the app kept last month by your food sales there.",
      "What each app charges, and how to find your real rate",
      "Want us to check your numbers?",
      "Rather talk it through?",
      "Book a demoTry the calculator",
      "It suits you best when guests already know your name and you would like them to order from you directly.",
      "One address for everything, before you start and after.",
      "Book a demo opens an email with our questions in it.",
      "Which plan fits the number of orders you take, or what several locations cost.",
      "The prices themselves are on the pricing page.",
      "What we need for your site: your menu, your photos and your domain name.",
      "Something on your site or in your admin that is not right.",
      "Tell us the restaurant’s name, and add a picture of the screen if you can.",
      "Did you order from a restaurant?",
      "Please call the restaurant itself.",
      "Put the same questions to us.",
      "Say it in the voicemail and while people hold: “You can also order on our website.”",
    ],
  },
  {
    why: "The heading of a comparison.",
    says: [
      `${SITE_NAME} or Owner.com: prices side by side`,
      `${SITE_NAME} or ChowNow: prices side by side`,
      `${SITE_NAME} beside Toast: add ordering, keep your POS`,
      `${SITE_NAME} beside Lightspeed: add ordering, keep your POS`,
      "What Owner.com has that we do not",
      "What ChowNow has that we do not",
      "What Toast has that we do not",
      "What Lightspeed Restaurant has that we do not",
    ],
  },
];

/** A sentence with its figures taken out, as this file writes them. */
export const withoutFigures = (sentence: string) =>
  sentence.replace(/\d[\d,.]*\d|\d/g, "#");

/** Waiting claims that are still on the site and that Manish has not allowed. */
export const claimsStoppingLaunch = (claims: Claim[] = CLAIMS) =>
  claims.filter(
    (claim) =>
      claim.status === "waiting" &&
      claim.says.length > 0 &&
      !claim.allowedAtLaunch,
  );
