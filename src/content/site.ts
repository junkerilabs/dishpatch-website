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
  { label: "Questions", href: "/#faq" },
];

/** The footer's "Dishpatch" column. */
export const FOOTER_LINKS: NavLink[] = [];

/** Where "Book a demo" leads. Null until that page exists. */
export const DEMO_HREF: string | null = null;

/** The pricing page. Null until that page exists. */
export const PRICING_HREF: string | null = null;
