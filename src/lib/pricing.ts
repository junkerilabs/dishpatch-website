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

/**
 * Monthly's price above is for early adopters, who keep it for as long as they
 * stay. This is what Monthly costs after that offer ends. Nobody has paid it
 * yet, so the site never calls it a regular price, a discount or a saving.
 * When the offer ends, put this price in PLAN_CENTS and null here, and every
 * mention of early adopters goes away.
 */
export const LATER_MONTHLY_CENTS: number | null = 19900;

/**
 * Whether Annual is offered. Not for now, as Manish asked on January 1, 2027.
 * Set to true to bring it back on every page, and first have its price above
 * and its set-up fee below decided.
 */
export const OFFER_ANNUAL: boolean = false;

/** Set-up, charged once. Zero on a plan that has none. */
export const SETUP_CENTS: SetupPrices = {
  payPerOrder: 50000,
  monthly: 0,
  annual: 0,
};

/** The month the calculator opens on. An owner changes both figures. */
export const DEFAULT_MONTH = { orders: 300, orderCents: 4000 };

/**
 * An ordering company that builds restaurant websites, as an example to set
 * beside ours. The page does not name it. The figures are from its own public
 * price page, read on the date below; read it again before changing the date.
 */
export const COMPETITOR = {
  planCents: 24900,
  salesPercent: 5,
  guestPercent: 5,
  checkedOn: "January 1, 2027",
} as const;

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

export type SetupPrices = Record<PlanId, number>;

export const PLAN_NAMES: Record<PlanId, string> = {
  payPerOrder: "Pay per order",
  monthly: "Monthly",
  annual: "Annual",
};

/** The plans on offer, in the order every page lists them. */
export const PLANS_ON_OFFER: PlanId[] = [
  "payPerOrder",
  "monthly",
  ...(OFFER_ANNUAL ? (["annual"] as const) : []),
];

/** The flat plans on offer, by name: "Monthly", or "Monthly and Annual". */
export const FLAT_PLAN_NAMES = PLANS_ON_OFFER.filter(
  (plan) => plan !== "payPerOrder",
)
  .map((plan) => PLAN_NAMES[plan])
  .join(" and ");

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
  ]
    .filter((row) => PLANS_ON_OFFER.includes(row.plan))
    .map((row) => ({ ...row, togetherCents: row.ownerCents + row.guestCents }));
  const low = Math.min(...rows.map((row) => row.togetherCents));
  return rows.map((row) => ({ ...row, lowest: row.togetherCents === low }));
}

/** The plans that cost least at a number of card orders. More than one when they tie. */
export function lowestPlans(cardOrders: number): PlanId[] {
  return planCosts(cardOrders)
    .filter((row) => row.lowest)
    .map((row) => row.plan);
}

// ---------- a month, side by side ----------

export type Month = {
  /** Orders in the month, all paid by card. */
  orders: number;
  /** The average order, before tax and tip. */
  orderCents: number;
  commissionPercent: number;
  adsPercent: number;
};

export type MonthColumn = {
  id: "monthly" | "payPerOrder" | "competitor" | "marketplace";
  planCents: number;
  /** Taken from sales: commission, a share of sales, ads. */
  fromSalesCents: number;
  /** Null when it is inside the commission. */
  processingCents: number | null;
  /** Everything the owner pays in the month. Set-up is never in it. */
  ownerCents: number;
  /** What guests pay on top in fees, or null when the app decides it. */
  guestCents: number | null;
  /** Paid once, or null when it is not known. */
  setupCents: number | null;
};

/** What a month of orders costs the owner and the guests, four ways. */
export function monthColumns({
  orders,
  orderCents,
  commissionPercent,
  adsPercent,
}: Month): MonthColumn[] {
  const processing = orders * processingFeeCents(orderCents);
  const share = (rate: number) => orders * shareCents(orderCents, rate);
  const column = (values: Omit<MonthColumn, "ownerCents">): MonthColumn => ({
    ...values,
    ownerCents:
      values.planCents + values.fromSalesCents + (values.processingCents ?? 0),
  });
  return [
    column({
      id: "monthly",
      planCents: PLAN_CENTS.monthly,
      fromSalesCents: 0,
      processingCents: processing,
      guestCents: 0,
      setupCents: SETUP_CENTS.monthly,
    }),
    column({
      id: "payPerOrder",
      planCents: 0,
      fromSalesCents: 0,
      processingCents: processing,
      guestCents: orders * ORDER_FEE_CENTS,
      setupCents: SETUP_CENTS.payPerOrder,
    }),
    column({
      id: "competitor",
      planCents: COMPETITOR.planCents,
      fromSalesCents: share(COMPETITOR.salesPercent),
      processingCents: processing,
      guestCents: share(COMPETITOR.guestPercent),
      setupCents: 0,
    }),
    column({
      id: "marketplace",
      planCents: 0,
      fromSalesCents: share(commissionPercent) + share(adsPercent),
      processingCents: null,
      guestCents: null,
      setupCents: null,
    }),
  ];
}

/**
 * How many orders a month cover the Monthly plan with what they save over a
 * marketplace. Null when an order saves nothing, as a very small one can.
 */
export function ordersToCoverMonthly({
  orderCents,
  commissionPercent,
  adsPercent,
}: Omit<Month, "orders">): number | null {
  const saved = dishpatchAdvantageCents(
    orderCents,
    commissionPercent,
    adsPercent,
  );
  return saved > 0 ? Math.ceil(PLAN_CENTS.monthly / saved) : null;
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

/** The plans that have a set-up fee and those that have none, by name. */
export function setupPlanNames(setup: SetupPrices = SETUP_CENTS) {
  const names = (plans: PlanId[]) =>
    plans.map((plan) => PLAN_NAMES[plan]).join(" and ");
  return {
    withFee: names(PLANS_ON_OFFER.filter((plan) => setup[plan] > 0)),
    without: names(PLANS_ON_OFFER.filter((plan) => setup[plan] === 0)),
  };
}

/** The set-up fee, where a plan has one. */
export const setupFeeCents = (setup: SetupPrices = SETUP_CENTS): number =>
  Math.max(...PLANS_ON_OFFER.map((plan) => setup[plan]));

/** "$500 set-up, once" or "No set-up fee", as a plan box lists it. */
export const setupLine = (cents: number): string =>
  cents > 0 ? `${price(cents)} set-up, once` : "No set-up fee";

export const EARLY_PRICE_LABEL = "Early adopter price";

/** What goes beside the early adopter price, or null once the offer is over. */
export function earlyPriceNote(
  monthlyCents: number = PLAN_CENTS.monthly,
  laterCents: number | null = LATER_MONTHLY_CENTS,
): string | null {
  return laterCents === null
    ? null
    : `${price(laterCents)} a month after the early adopter offer ends. Early adopters keep ${price(monthlyCents)} for as long as they stay.`;
}

/** The sentence under the plan table for a number of card orders. */
export function planVerdict(cardOrders: number): string {
  const guestFees = cardOrders * ORDER_FEE_CENTS;
  const lowest = lowestPlans(cardOrders);
  if (lowest.length === 1 && lowest[0] === "payPerOrder")
    return "At this volume Pay per order costs least each month, and your guests pay all of it.";
  if (lowest.includes("payPerOrder"))
    return `At this volume Pay per order and ${lowest
      .filter((plan) => plan !== "payPerOrder")
      .map((plan) => PLAN_NAMES[plan])
      .join(
        " and ",
      )} cost the same in all: the ${price(guestFees)} your guests would pay in fees equals the plan.`;
  return `At this volume a flat plan costs less in all than Pay per order once the ${price(guestFees)} your guests would pay in fees is counted, and their bill has no service fee on it.`;
}
