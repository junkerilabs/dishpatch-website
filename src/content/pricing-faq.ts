import type { FaqItem } from "@/components/faq";
import {
  FLAT_PLAN_NAMES,
  ORDER_FEE_CENTS,
  price,
  SETUP_CENTS,
  type SetupPrices,
  setupFeeCents,
  setupPlanNames,
  usd,
} from "@/lib/pricing";

type Prices = { orderFeeCents: number; setup: SetupPrices };

/**
 * "About the bill" on the pricing page. The prices inside the questions and
 * answers come from the shared prices; they are arguments so a test can change
 * one and see it change here.
 */
export function pricingFaq({
  orderFeeCents = ORDER_FEE_CENTS,
  setup = SETUP_CENTS,
}: Partial<Prices> = {}): FaqItem[] {
  const { withFee, without } = setupPlanNames(setup);
  return [
    {
      id: "faq-order-fee",
      question: `Who pays the ${usd(orderFeeCents)} order fee?`,
      answer: `On Pay per order, the guest. It shows as a service fee line at checkout on orders paid by card; cash orders carry none. On ${FLAT_PLAN_NAMES} there is no order fee, so your guests see no service fee at all.`,
    },
    {
      id: "faq-switch-plan",
      question: "Can I start on Pay per order and switch later?",
      answer:
        "Yes, at any time. A flat plan costs less in all once the fees your guests pay in a month come to more than the plan. The table above shows where that point is.",
    },
    {
      id: "faq-set-up-fee",
      question: `What does the ${price(setupFeeCents(setup))} set-up fee cover?`,
      answer: `We open your account, build your website and set everything up with you: menu, payouts, domain and kitchen printer. It is charged once, on ${withFee}. The same work is done on ${without}, with no set-up fee.`,
    },
    {
      id: "faq-get-account",
      question: "How do I get an account?",
      // The board says "Book a call or write to us". The site has no address to
      // write to yet, so the answer names only what an owner can do today.
      answer:
        "Book a call. There is no self sign-up form: we create your restaurant’s account, build your site and hand you the admin once it is set up.",
    },
    {
      id: "faq-several-locations",
      question: "I have several locations. What do I pay?",
      answer:
        "Each location is on its own plan, and they do not have to match. You sign in once for all of them.",
    },
    {
      id: "faq-payouts",
      question: "When do I get the money from card orders?",
      answer:
        "Stripe pays out to your bank account. Each payout is listed in your Stripe account.",
    },
  ];
}
