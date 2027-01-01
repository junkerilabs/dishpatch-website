// What the delivery apps charge a restaurant, as each one publishes it. The
// pages they come from, and the day they were read, are in
// src/content/sources.ts. Like our own prices, no page types one of these.
import type { SourceId } from "@/content/sources";

export type AppPlan = {
  name: string;
  /** Percent of the order on a delivery order. */
  deliveryPercent: number;
};

export type DeliveryApp = {
  name: string;
  source: SourceId;
  plans: AppPlan[];
  /** Percent on a pickup order, or null when the page gives none. */
  pickupPercent: number | null;
};

export const DOORDASH = {
  name: "DoorDash",
  source: "doordash",
  plans: [
    { name: "Basic", deliveryPercent: 15 },
    { name: "Plus", deliveryPercent: 25 },
    { name: "Premier", deliveryPercent: 30 },
  ],
  pickupPercent: 6,
} as const satisfies DeliveryApp;

export const UBER_EATS = {
  name: "Uber Eats",
  source: "uberEats",
  plans: [
    { name: "Lite", deliveryPercent: 20 },
    { name: "Plus", deliveryPercent: 25 },
    { name: "Premium", deliveryPercent: 30 },
  ],
  /** When the prices match those in the restaurant. */
  pickupPercent: 7,
  /** When they do not. */
  pickupUnmatchedPercent: 10,
} as const satisfies DeliveryApp & { pickupUnmatchedPercent: number };

/** Grubhub charges for marketing and for delivery apart. Delivery is "from" this rate. */
export const GRUBHUB_DELIVERY_FROM_PERCENT = 10;
const grubhub = (name: string, marketing: number) => ({
  name,
  marketingPercent: marketing,
  deliveryPercent: marketing + GRUBHUB_DELIVERY_FROM_PERCENT,
});
export const GRUBHUB = {
  name: "Grubhub",
  source: "grubhub",
  plans: [grubhub("Basic", 5), grubhub("Plus", 15), grubhub("All-access", 20)],
  pickupPercent: null,
} as const satisfies DeliveryApp;
