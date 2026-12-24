// Every price on the site and every sum worked out from one. Change a number
// here and it changes everywhere: plan boxes, tables, sentences and questions.
// No page types a price or a result by hand (src/lib/no-typed-prices.test.ts).
//
// Money is held in whole cents, so no sum picks up a floating-point error.

/** What Dishpatch adds to a card order on Pay per order. The guest pays it. */
export const ORDER_FEE_CENTS = 100;

/** Card processing, charged by Stripe and not by Dishpatch: 2.9% + 30 cents. */
export const PROCESSING_PERCENT = 2.9;
export const PROCESSING_FIXED_CENTS = 30;

/** Flat plans, a month, for one location. Annual is paid a year up front. */
export const PLAN_CENTS = { monthly: 14900, annual: 13900 } as const;

/** Charged once on Monthly and Annual. Pay per order has none. */
export const SETUP_FEE_CENTS = 9900;

/** The order used in the marketplace comparison. */
export const SAMPLE_ORDER_CENTS = 4000;

/** Commission a marketplace app takes, in percent. The comparison opens on the default. */
export const COMMISSION_PERCENTS = [15, 25, 30] as const;
export const DEFAULT_COMMISSION_PERCENT = 25;

/**
 * What an owner spends on a marketplace's ads and promotions, as a share of
 * the order. 5 and 10 are placeholders for Manish to confirm before launch,
 * so the comparison opens on none: the opening figure rests only on the
 * commission, which has a source.
 */
export const ADS_PERCENTS = [0, 5, 10] as const;
export const DEFAULT_ADS_PERCENT = 0;

/** Card orders a month, for "Which plan costs least". */
export const ORDER_VOLUMES = [60, 150, 400] as const;
export const DEFAULT_ORDER_VOLUME = 150;

export type PlanPrices = { monthly: number; annual: number };

export type PlanId = "payPerOrder" | "monthly" | "annual";

export const PLAN_NAMES: Record<PlanId, string> = {
  payPerOrder: "Pay per order",
  monthly: "Monthly",
  annual: "Annual",
};

// ---------- sums ----------

/** Card processing on an order, to the nearest cent. */
export function processingFeeCents(orderCents: number): number {
  return (
    Math.round((orderCents * PROCESSING_PERCENT) / 100) + PROCESSING_FIXED_CENTS
  );
}

/** What an order leaves the owner on their Dishpatch site: no commission, no ads. */
export function dishpatchKeepsCents(orderCents: number): number {
  return orderCents - processingFeeCents(orderCents);
}

/** A share of an order, to the nearest cent. */
export function shareCents(orderCents: number, percent: number): number {
  return Math.round((orderCents * percent) / 100);
}

/** What an order leaves the owner on a marketplace app. Card processing is inside the commission. */
export function marketplaceKeepsCents(
  orderCents: number,
  commissionPercent: number,
  adsPercent: number,
): number {
  return (
    orderCents -
    shareCents(orderCents, commissionPercent) -
    shareCents(orderCents, adsPercent)
  );
}

/** How much more an order leaves the owner on Dishpatch than on a marketplace app. */
export function dishpatchAdvantageCents(
  orderCents: number,
  commissionPercent: number,
  adsPercent: number,
): number {
  return (
    dishpatchKeepsCents(orderCents) -
    marketplaceKeepsCents(orderCents, commissionPercent, adsPercent)
  );
}

/** Annual, paid a year up front. */
export const annualTotalCents = (plans: PlanPrices = PLAN_CENTS): number =>
  plans.annual * 12;

/** How much less a year Annual costs than twelve months of Monthly. */
export const annualSavingCents = (plans: PlanPrices = PLAN_CENTS): number =>
  (plans.monthly - plans.annual) * 12;

/**
 * The number of card orders a month at which a flat plan stops costing more
 * than the fees guests would pay on Pay per order.
 */
export function breakEvenOrders(plan: "monthly" | "annual"): number {
  return Math.ceil(PLAN_CENTS[plan] / ORDER_FEE_CENTS);
}

export type PlanCost = {
  plan: PlanId;
  /** What the owner pays Dishpatch in a month. */
  ownerCents: number;
  /** What guests pay in order fees in a month. */
  guestCents: number;
  togetherCents: number;
  lowest: boolean;
};

/** A month on each plan at a number of card orders. Set-up and card processing are not in these sums. */
export function planCosts(cardOrders: number): PlanCost[] {
  const rows = [
    {
      plan: "payPerOrder" as const,
      ownerCents: 0,
      guestCents: cardOrders * ORDER_FEE_CENTS,
    },
    { plan: "monthly" as const, ownerCents: PLAN_CENTS.monthly, guestCents: 0 },
    { plan: "annual" as const, ownerCents: PLAN_CENTS.annual, guestCents: 0 },
  ].map((row) => ({ ...row, togetherCents: row.ownerCents + row.guestCents }));
  const low = Math.min(...rows.map((row) => row.togetherCents));
  return rows.map((row) => ({ ...row, lowest: row.togetherCents === low }));
}

/** The plans that cost least at a number of card orders. More than one when they tie. */
export function lowestPlans(cardOrders: number): PlanId[] {
  return planCosts(cardOrders)
    .filter((row) => row.lowest)
    .map((row) => row.plan);
}

// ---------- words ----------

const dollars = (cents: number, digits: number) =>
  `$${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;

/** An amount with its cents: $38.54, $0.00. */
export const usd = (cents: number): string => dollars(cents, 2);

/** A price: cents only when there are some. $149, $1,668, $1.50. */
export const price = (cents: number): string =>
  dollars(cents, cents % 100 === 0 ? 0 : 2);

/** An amount taken off: −$1.46. Zero has no sign. */
export const minus = (cents: number): string =>
  cents === 0 ? usd(0) : `\u2212${usd(cents)}`;

export const percent = (value: number): string => `${value}%`;

/** A count with thousands separators: 1,200. */
export const count = (value: number): string => value.toLocaleString("en-US");

/** "2.9% + 30¢", as every plan box lists it. */
export const PROCESSING_LABEL = `${percent(PROCESSING_PERCENT)} + ${PROCESSING_FIXED_CENTS}\u00a2`;

/** The only thing cost comparisons say about card processing: Dishpatch does not charge or receive it. */
export const PROCESSING_NOTE = "Additional card processing fees may apply.";

/** The sentence under the plan table for a number of card orders. */
export function planVerdict(cardOrders: number): string {
  const guestFees = cardOrders * ORDER_FEE_CENTS;
  const lowest = lowestPlans(cardOrders);
  if (lowest.length === 1 && lowest[0] === "payPerOrder")
    return "At this volume Pay per order costs least, and none of it comes from you.";
  if (lowest.includes("payPerOrder"))
    return `At this volume Pay per order and ${lowest
      .filter((plan) => plan !== "payPerOrder")
      .map((plan) => PLAN_NAMES[plan])
      .join(
        " and ",
      )} cost the same in all: the ${price(guestFees)} your guests would pay in fees equals the plan.`;
  return `At this volume a flat plan costs less in all than Pay per order once the ${price(guestFees)} your guests would pay in fees is counted, and their bill has no service fee on it.`;
}
