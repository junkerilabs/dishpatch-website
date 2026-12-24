import type { Metadata } from "next";
import { Header } from "@/components/header";
import { InEveryPlan } from "@/components/pricing/in-every-plan";
import { Plans } from "@/components/pricing/plans";
import { WhichPlan } from "@/components/pricing/which-plan";

export const metadata: Metadata = {
  title: "Pricing · Dishpatch",
};

export default function PricingPage() {
  return (
    <>
      <Header current="Pricing" />
      <main id="main">
        <Plans />
        <WhichPlan />
        <InEveryPlan />
      </main>
    </>
  );
}
