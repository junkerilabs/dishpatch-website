import { ButtonLink } from "@/components/button";
import { DEMO_HREF, demoHrefFor } from "@/content/site";
import {
  annualSavingCents,
  annualTotalCents,
  EARLY_PRICE_LABEL,
  earlyPriceNote,
  FLAT_PLAN_NAMES,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PLAN_NAMES,
  PLANS_ON_OFFER,
  type PlanPrices,
  PROCESSING_LABEL,
  price,
  SETUP_CENTS,
  type SetupPrices,
  setupLine,
  usd,
} from "@/lib/pricing";

type PlansProps = {
  /** Where "Book a demo" lives. The plan buttons show only when it exists. */
  demoHref?: string | null;
  // The prices default to the shared ones. They are props so a test can change
  // one and see it change in every box.
  plans?: PlanPrices;
  orderFeeCents?: number;
  setup?: SetupPrices;
  processingLabel?: string;
  laterNote?: string | null;
};

/** The top of the pricing page: Pay per order, then the flat plans on offer. */
export function Plans({
  demoHref = DEMO_HREF,
  plans = PLAN_CENTS,
  orderFeeCents = ORDER_FEE_CENTS,
  setup = SETUP_CENTS,
  processingLabel = PROCESSING_LABEL,
  laterNote = earlyPriceNote(plans.monthly),
}: PlansProps) {
  const payPerOrderHref = demoHrefFor("payPerOrder", demoHref);
  const payPerOrder = [
    { figure: price(0), label: "a month" },
    { figure: usd(orderFeeCents), label: "per card order" },
    { figure: price(setup.payPerOrder), label: "set-up, once" },
    { figure: processingLabel, label: "card processing" },
  ];
  const flat = [
    {
      id: "monthly" as const,
      cents: plans.monthly,
      early: laterNote,
      billing: "Billed each month. Stop whenever you like.",
      saving: "",
    },
    {
      id: "annual" as const,
      cents: plans.annual,
      early: null,
      billing: `One year paid up front: ${price(annualTotalCents(plans))}.`,
      saving: `${price(annualSavingCents(plans))} less a year than paying monthly`,
    },
  ].filter(({ id }) => PLANS_ON_OFFER.includes(id));
  // One flat plan alone fills the width: its details go beside its price.
  const alone = flat.length === 1;
  const flatLines = (id: "monthly" | "annual") => [
    setupLine(setup[id]),
    `${processingLabel} card processing`,
    "No order fee for you or your guests",
  ];

  return (
    <section className="wrap pt-[clamp(2rem,5.6vw,4.5rem)] pb-[clamp(1.75rem,4vw,3rem)]">
      <h1 className="d h1 max-w-[17em]">
        Start with no monthly fee. Switch when it pays to.
      </h1>
      <p className="lead mt-4 max-w-[38em]">
        No plan takes a commission on your food. The plans differ in how you
        pay.
      </p>

      <div
        data-plan="payPerOrder"
        className="mt-[clamp(1.5rem,3.6vw,2.5rem)] flex flex-wrap items-center gap-x-[clamp(1.25rem,3vw,2.25rem)] gap-y-4 rounded-lg border-2 border-ink bg-card p-[clamp(1.125rem,2.8vw,2rem)]"
      >
        <div className="min-w-0 flex-[1_1_16.875rem]">
          <h2 className="text-[1.375rem] font-bold">
            {PLAN_NAMES.payPerOrder}
          </h2>
          <p className="mt-[0.375rem] max-w-[32em] text-ink2">
            Nothing to pay each month, and no contract. You pay the set-up once.
            Switch to {FLAT_PLAN_NAMES.replace(" and ", " or ")} whenever you
            like.
          </p>
        </div>
        <dl className="m-0 flex min-w-0 flex-[0_1_auto] flex-wrap justify-start gap-x-[clamp(0.875rem,2vw,1.625rem)] gap-y-3">
          {payPerOrder.map(({ figure, label }) => (
            <div key={label}>
              <dt className="whitespace-nowrap text-[0.875rem] font-semibold text-mut">
                {label}
              </dt>
              <dd className="d m-0 whitespace-nowrap text-[clamp(1.625rem,2.8vw,2.125rem)]">
                {figure}
              </dd>
            </div>
          ))}
        </dl>
        {payPerOrderHref && (
          <ButtonLink href={payPerOrderHref} variant="primary" size="lg">
            Start on {PLAN_NAMES.payPerOrder}
          </ButtonLink>
        )}
        <p className="flex-[1_1_100%] text-[0.9375rem] text-mut">
          The {usd(orderFeeCents)} is added to the guest’s bill as a service fee
          on card orders. Cash orders carry no fee and no card processing.
        </p>
      </div>

      <h2 className="mt-[clamp(1.75rem,4vw,3rem)] text-[1.25rem] font-bold">
        Or pay a flat price, with no order fee
      </h2>
      <div className="mt-[0.875rem] grid grid-cols-[repeat(auto-fit,minmax(min(16.25rem,100%),1fr))] overflow-hidden rounded-lg border border-line bg-card">
        {flat.map(({ id, cents, early, billing, saving }) => {
          const href = demoHrefFor(id, demoHref);
          return (
            <div
              key={id}
              data-plan={id}
              className={`-mt-px -ml-px flex flex-col gap-[0.625rem] border-t border-l border-line p-[clamp(1.125rem,2.4vw,1.75rem)] ${
                alone
                  ? "md:grid md:grid-cols-2 md:gap-x-[clamp(1.5rem,4vw,3.5rem)]"
                  : ""
              }`}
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
              <p className="text-[1rem] text-ink2">{billing}</p>
              <ul
                className={`m-0 list-none p-0 text-[1rem] ${
                  alone ? "md:col-start-2 md:row-span-5 md:row-start-1" : ""
                }`}
              >
                {flatLines(id).map((line) => (
                  <li key={line} className="border-t border-line py-2">
                    {line}
                  </li>
                ))}
              </ul>
              {!alone && (
                <p className="min-h-[1.5em] text-[0.9375rem] font-bold">
                  {saving}
                </p>
              )}
              {href && (
                <ButtonLink
                  href={href}
                  variant="ink"
                  className={alone ? "md:self-end" : "mt-auto"}
                >
                  Choose {PLAN_NAMES[id]}
                </ButtonLink>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-[0.875rem] text-[0.9375rem] text-mut">
        Prices are for one location. Card processing is Stripe’s charge on card
        payments, the same on every plan, taken before the payout reaches your
        bank.
      </p>
    </section>
  );
}
