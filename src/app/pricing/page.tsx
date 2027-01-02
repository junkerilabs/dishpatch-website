import type { Metadata } from "next";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { PhoneBarArea } from "@/components/phone-bar";
import { AboutTheBill } from "@/components/pricing/about-the-bill";
import { InEveryPlan } from "@/components/pricing/in-every-plan";
import { Plans } from "@/components/pricing/plans";
import { WhichPlan } from "@/components/pricing/which-plan";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF } from "@/content/site";
import { pricingData } from "@/content/structured-data";

export const metadata: Metadata = pageMetadata("pricing");

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingData()} />
      <Header current="Pricing" />
      <main id="main">
        <Plans />
        <PhoneBarArea>
          <WhichPlan />
          <InEveryPlan />
          <AboutTheBill />
        </PhoneBarArea>
        <ClosingCall
          title="Not sure which plan fits?"
          text="Bring a month of your own order numbers to a 20-minute call and we will work it out with you. Then we set your account up."
          demoHref={DEMO_HREF}
          secondary={{ label: "See the product", href: "/#product" }}
        />
      </main>
    </>
  );
}
