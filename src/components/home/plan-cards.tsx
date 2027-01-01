import { ButtonLink, MoreLink } from "@/components/button";
import {
  DEMO_HREF,
  demoHrefFor,
  PRICING_HREF,
  SITE_NAME,
} from "@/content/site";
import {
  annualTotalCents,
  EARLY_PRICE_LABEL,
  earlyPriceNote,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PLAN_NAMES,
  PLANS_ON_OFFER,
  type PlanId,
  PROCESSING_LABEL,
  price,
  SETUP_CENTS,
  setupLine,
  usd,
} from "@/lib/pricing";

const ALL_CARDS: {
  id: PlanId;
  cents: number;
  early?: string | null;
  lines: string[];
}[] = [
  {
    id: "payPerOrder",
    cents: 0,
    lines: [
      `Your guest pays a ${usd(ORDER_FEE_CENTS)} service fee on a card order`,
      setupLine(SETUP_CENTS.payPerOrder),
      "No contract",
    ],
  },
  {
    id: "monthly",
    cents: PLAN_CENTS.monthly,
    early: earlyPriceNote(),
    lines: [
      "No order fee for you or your guests",
      setupLine(SETUP_CENTS.monthly),
      "Billed each month. Stop whenever you like.",
    ],
  },
  {
    id: "annual",
    cents: PLAN_CENTS.annual,
    lines: [
      "No order fee for you or your guests",
      setupLine(SETUP_CENTS.annual),
      `One year paid up front: ${price(annualTotalCents())}.`,
    ],
  },
];

const CARDS = ALL_CARDS.filter(({ id }) => PLANS_ON_OFFER.includes(id));

/** The plans on offer, at the top of the cost section: what we charge, with nothing to click. */
export function PlanCards({
  demoHref = DEMO_HREF,
}: {
  demoHref?: string | null;
}) {
  return (
    <div>
      <h2 className="d h2">What {SITE_NAME} costs</h2>
      <p className="lead mt-3 max-w-[38em]">
        Prices are for one location. No plan takes a commission on your food.
      </p>
      <div className="mt-[clamp(1.125rem,2.4vw,1.75rem)] grid grid-cols-[repeat(auto-fit,minmax(min(16.25rem,100%),1fr))] overflow-hidden rounded-lg border border-line">
        {CARDS.map(({ id, cents, early, lines }) => {
          const href = demoHrefFor(id, demoHref);
          return (
            <div
              key={id}
              data-plan={id}
              className="-mt-px -ml-px flex flex-col gap-[0.625rem] border-t border-l border-line p-[clamp(1.125rem,2.4vw,1.75rem)]"
            >
              <h3 className="text-[1.1875rem] font-bold">{PLAN_NAMES[id]}</h3>
              <p>
                {early && (
                  <span className="block text-[0.9375rem] font-bold text-accd">
                    {EARLY_PRICE_LABEL}
                  </span>
                )}
                <span className="d text-[clamp(2.125rem,3.6vw,2.75rem)]">
                  {price(cents)}
                </span>
                <span className="font-bold"> a month</span>
              </p>
              {early && <p className="text-[1rem] text-ink2">{early}</p>}
              <ul className="m-0 list-none p-0 text-[1rem]">
                {lines.map((line) => (
                  <li key={line} className="border-t border-line py-2">
                    {line}
                  </li>
                ))}
              </ul>
              {href && (
                <ButtonLink href={href} variant="ink" className="mt-auto">
                  Choose {PLAN_NAMES[id]}
                </ButtonLink>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.9375rem] text-mut">
        <p>
          {PROCESSING_LABEL} card processing, charged by Stripe, on each plan.
        </p>
        {PRICING_HREF && (
          <p className="text-ink">
            <MoreLink href={PRICING_HREF}>Everything in each plan</MoreLink>
          </p>
        )}
      </div>
    </div>
  );
}
