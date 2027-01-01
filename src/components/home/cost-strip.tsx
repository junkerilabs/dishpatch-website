import { ORDER_FEE_CENTS, PROCESSING_LABEL, price, usd } from "@/lib/pricing";

/** The three cost figures under the opening. Every number comes from the shared prices. */
export function CostStrip() {
  const figures = [
    { figure: price(0), label: "commission on your food" },
    {
      figure: `${price(0)} a month`,
      label: `to start, with ${usd(ORDER_FEE_CENTS)} per card order`,
    },
    { figure: PROCESSING_LABEL, label: "card processing, through Stripe" },
  ];
  return (
    <section aria-label="What it costs" className="band">
      <dl className="wrap my-0 grid gap-x-[clamp(20px,3.2vw,40px)] py-[clamp(18px,2.4vw,28px)] max-md:divide-y max-md:divide-line md:grid-cols-3">
        {figures.map(({ figure, label }) => (
          <div key={label} className="flex flex-col max-md:py-[14px]">
            <dt className="order-1 mt-1 text-balance text-ink2">{label}</dt>
            <dd className="d order-0 m-0 whitespace-nowrap text-[clamp(26px,2.6vw,32px)]">
              {figure}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
