import { MoreLink } from "@/components/button";
import { Faq } from "@/components/faq";
import { pricingFaq } from "@/content/pricing-faq";

/** "About the bill": six questions, with the same question part as the home page. */
export function AboutTheBill() {
  return (
    <section id="bill" className="border-t border-line bg-card">
      <div className="wrap sec flex flex-wrap gap-[clamp(24px,5.6vw,80px)]">
        <div className="min-w-0 flex-[1_1_260px]">
          <h2 className="d h2">About the bill</h2>
          <p className="lead mt-3 max-w-[24em]">
            How these costs compare with a marketplace app is on the home page.
          </p>
          <p className="mt-2">
            <MoreLink href="/#cost">See the comparison</MoreLink>
          </p>
        </div>
        <div className="min-w-0 flex-[2.2_1_480px]">
          <Faq items={pricingFaq()} openFirst />
        </div>
      </div>
    </section>
  );
}
