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
      <dl className="wrap m-0 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))]">
        {figures.map(({ figure, label }) => (
          <div key={label} className="flex items-baseline gap-3 py-[18px]">
            <dt className="order-1 text-ink2">{label}</dt>
            <dd className="m order-0 m-0 whitespace-nowrap text-[22px]">
              {figure}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
