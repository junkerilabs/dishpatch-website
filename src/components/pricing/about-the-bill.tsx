import { MoreLink } from "@/components/button";
import { Faq } from "@/components/faq";
import { pricingFaq } from "@/content/pricing-faq";

/** "About the bill": six questions, with the same question part as the home page. */
export function AboutTheBill() {
  return (
    <section id="bill" className="border-t border-line bg-card">
      <div className="wrap sec flex flex-wrap gap-[clamp(1.5rem,5.6vw,5rem)]">
        <div className="min-w-0 flex-[1_1_16.25rem]">
          <h2 className="d h2">About the bill</h2>
          <p className="lead mt-3 max-w-[24em]">
            How these costs compare with a marketplace app is on the home page.
          </p>
          <p className="mt-2">
            <MoreLink href="/#cost">See the comparison</MoreLink>
          </p>
        </div>
        <div className="min-w-0 flex-[2.2_1_30rem]">
          <Faq items={pricingFaq()} openFirst />
        </div>
      </div>
    </section>
  );
}
