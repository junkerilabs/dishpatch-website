import { PLAN_SLUGS } from "@/content/site";
import { PLAN_NAMES, PLANS_ON_OFFER } from "@/lib/pricing";

export const ORDERS_TODAY_CHOICES = [
  "We do not take them yet",
  "Marketplace apps only",
  "Our own website",
  "Both",
] as const;

export const PLAN_UNSURE = "Not sure yet";

/** The plan a plan box sent along in the address, /demo?plan=monthly, by name. A plan that is not on offer counts as none. */
export function planFromAddress(search: string): string {
  const slug = new URLSearchParams(search).get("plan");
  const id = PLANS_ON_OFFER.find((plan) => PLAN_SLUGS[plan] === slug);
  return id ? PLAN_NAMES[id] : PLAN_UNSURE;
}
