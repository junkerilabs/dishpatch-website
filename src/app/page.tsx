import type { Metadata } from "next";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { AdminScreens } from "@/components/home/admin-screens";
import { Comparison } from "@/components/home/comparison";
import { CostStrip } from "@/components/home/cost-strip";
import { GettingLive } from "@/components/home/getting-live";
import { Hero } from "@/components/home/hero";
import { LiveOrders } from "@/components/home/live-orders";
import { Ordering } from "@/components/home/ordering";
import { Questions } from "@/components/home/questions";
import { Rewards } from "@/components/home/rewards";
import { Website } from "@/components/home/website";
import { WhatIsIncluded } from "@/components/home/what-is-included";
import { JsonLd } from "@/components/json-ld";
import { PhoneBarArea } from "@/components/phone-bar";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF, PRICING_HREF, SHOW_COST_STRIP } from "@/content/site";
import { siteData } from "@/content/structured-data";

export const metadata: Metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteData()} />
      <Header />
      <main id="main">
        <Hero />
        {SHOW_COST_STRIP && <CostStrip />}
        <PhoneBarArea pricingHref={PRICING_HREF}>
          <section
            id="product"
            aria-label="The product"
            className="wrap sec grid grid-cols-[minmax(0,1fr)] gap-[clamp(48px,7vw,96px)]"
          >
            <Ordering />
            <LiveOrders />
            <Rewards />
            <AdminScreens />
          </section>
          <Website />
          <WhatIsIncluded />
          <Comparison />
          <GettingLive />
          <Questions />
        </PhoneBarArea>
        <ClosingCall
          title="See it running before you decide"
          text="A 20-minute call with someone who knows the product. We walk through a restaurant’s site, live orders and the admin, and answer what you ask."
          demoHref={DEMO_HREF}
          secondary={
            PRICING_HREF ? { label: "See pricing", href: PRICING_HREF } : null
          }
        />
      </main>
    </>
  );
}
