import { Header } from "@/components/header";
import { AdminScreens } from "@/components/home/admin-screens";
import { Comparison } from "@/components/home/comparison";
import { CostStrip } from "@/components/home/cost-strip";
import { Hero } from "@/components/home/hero";
import { LiveOrders } from "@/components/home/live-orders";
import { Ordering } from "@/components/home/ordering";
import { Rewards } from "@/components/home/rewards";
import { Website } from "@/components/home/website";
import { WhatIsIncluded } from "@/components/home/what-is-included";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <CostStrip />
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
      </main>
    </>
  );
}
