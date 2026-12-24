import { PLAN_SLUGS } from "@/content/site";
import { PLAN_NAMES } from "@/lib/pricing";

export const LOCATION_CHOICES = [
  "One",
  "Two",
  "Three to five",
  "More than five",
] as const;

export const ORDERS_TODAY_CHOICES = [
  "We do not take them yet",
  "Marketplace apps only",
  "Our own website",
  "Both",
] as const;

export const PLAN_UNSURE = "Not sure yet";

export const PLAN_CHOICES = [
  PLAN_UNSURE,
  PLAN_NAMES.payPerOrder,
  PLAN_NAMES.monthly,
  PLAN_NAMES.annual,
] as const;

/** The plan a plan box sent along in the address, /demo?plan=annual, as the form's choice. */
export function planFromAddress(search: string): (typeof PLAN_CHOICES)[number] {
  const slug = new URLSearchParams(search).get("plan");
  const id = (Object.keys(PLAN_SLUGS) as (keyof typeof PLAN_SLUGS)[]).find(
    (key) => PLAN_SLUGS[key] === slug,
  );
  return id ? PLAN_NAMES[id] : PLAN_UNSURE;
}
