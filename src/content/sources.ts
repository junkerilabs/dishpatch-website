// Every page outside this site that an article or a comparison rests on, with
// the day it was read. A page may link to another site only if the address is
// here: the link check reads this list too (scripts/check-links.ts).
// When a figure changes at its source, change it in src/lib/market.ts and the
// day here.

export type Source = { name: string; href: string; readOn: string };

export const SOURCES = {
  doordash: {
    name: "DoorDash, pricing for restaurants",
    href: "https://merchants.doordash.com/en-us/products/pricing",
    readOn: "January 1, 2027",
  },
  uberEats: {
    name: "Uber Eats, pricing for restaurants",
    href: "https://merchants.ubereats.com/us/en/pricing/",
    readOn: "January 1, 2027",
  },
  grubhub: {
    name: "Grubhub, Marketplace plans",
    href: "https://get.grubhub.com/marketplace",
    readOn: "January 1, 2027",
  },
  stripe: {
    name: "Stripe, payments pricing",
    href: "https://stripe.com/payments/pricing",
    readOn: "January 1, 2027",
  },
  googleOrdering: {
    name: "Google Business Profile Help, online ordering options",
    href: "https://support.google.com/business/answer/10842217?hl=en",
    readOn: "January 1, 2027",
  },
  fdaAllergens: {
    name: "U.S. Food and Drug Administration, the nine major food allergens",
    href: "https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen",
    readOn: "January 1, 2027",
  },
  pciCodes: {
    name: "PCI Security Standards Council, card security codes",
    href: "https://www.pcisecuritystandards.org/faqs/1319/",
    readOn: "January 1, 2027",
  },
  owner: {
    name: "Owner.com, pricing",
    href: "https://www.owner.com/pricing",
    readOn: "January 1, 2027",
  },
  chownow: {
    name: "ChowNow, pricing plans",
    href: "https://get.chownow.com/pricing/",
    readOn: "January 1, 2027",
  },
  chownowLite: {
    name: "ChowNow, Launch Lite offer",
    href: "https://get.chownow.com/get-started/launch-lite/",
    readOn: "January 1, 2027",
  },
  toast: {
    name: "Toast, pricing",
    href: "https://pos.toasttab.com/pricing",
    readOn: "January 1, 2027",
  },
  toastVsLightspeed: {
    name: "Toast, its own comparison with Lightspeed",
    href: "https://pos.toasttab.com/compare/toast-vs-lightspeed",
    readOn: "January 1, 2027",
  },
  lightspeed: {
    name: "Lightspeed Restaurant, pricing",
    href: "https://www.lightspeedhq.com/pos/restaurant/pricing/",
    readOn: "January 1, 2027",
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
