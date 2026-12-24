// Names and links used on every page. A link is listed here only when the page
// or section it points to exists: the link check in CI fails otherwise.
export const SITE_NAME = "Dishpatch";

export const TAGLINE =
  "A website, online ordering and rewards for independent restaurants, with no commission on food.";

export type NavLink = { label: string; href: string };

/** The header's links, in order. */
export const NAV_LINKS: NavLink[] = [
  { label: "Product", href: "/#product" },
  { label: "Compare", href: "/#cost" },
  { label: "Pricing", href: "/pricing" },
  { label: "Questions", href: "/#faq" },
];

/** The footer's "Dishpatch" column. */
export const FOOTER_LINKS: NavLink[] = [{ label: "Pricing", href: "/pricing" }];

/** Where "Book a demo" leads. Null until that page exists. */
export const DEMO_HREF: string | null = null;

/** The pricing page. Null until that page exists. */
export const PRICING_HREF: string | null = "/pricing";

/** The plan a "Choose" button carries to Book a demo: /demo?plan=annual. */
export const PLAN_SLUGS = {
  payPerOrder: "pay-per-order",
  monthly: "monthly",
  annual: "annual",
} as const;

/** Where a plan's button leads, or null while Book a demo does not exist. */
export function demoHrefFor(
  plan: keyof typeof PLAN_SLUGS,
  demoHref: string | null = DEMO_HREF,
): string | null {
  return demoHref ? `${demoHref}?plan=${PLAN_SLUGS[plan]}` : null;
}
