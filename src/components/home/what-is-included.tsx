import { MoreLink } from "@/components/button";
import { Included } from "@/components/included";
import { PRICING_HREF } from "@/content/site";

/** "What is included", with the list the pricing page also shows. */
export function WhatIsIncluded({
  pricingHref = PRICING_HREF,
}: {
  pricingHref?: string | null;
}) {
  return (
    <section className="wrap sec" aria-labelledby="included-heading">
      <div className="mb-[clamp(1.25rem,3vw,2.25rem)] flex flex-wrap items-end justify-between gap-x-8 gap-y-[0.625rem]">
        <div>
          <h2 id="included-heading" className="d h2">
            What is included
          </h2>
          <p className="lead mt-3 max-w-[32em]">
            Every plan has all of it. Plans differ in how you pay, not in what
            you get.
          </p>
        </div>
        {pricingHref && <MoreLink href={pricingHref}>See pricing</MoreLink>}
      </div>
      <Included />
    </section>
  );
}
