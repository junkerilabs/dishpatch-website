// Names and links used on every page. A link is listed here only when the page
// or section it points to exists: the link check in CI fails otherwise.
/**
 * The platform's name, written here and nowhere else. Every page, title, label
 * and social tag reads it from here. After changing it, run
 * `node scripts/make-social-image.ts` and `npm run claims`: they redraw the
 * social image, its description and docs/claims.md with the new name.
 * The repository, the package and names in the code keep the older name.
 */
export const SITE_NAME = "Heyord";

/** What the social preview image says, for people who cannot see it. */
export const SOCIAL_IMAGE_ALT = `${SITE_NAME}. Online ordering on your own website. No commission. A website, ordering and rewards for independent restaurants.`;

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

/**
 * Where "Log in" leads: the operator console, on its own address. Asked for by
 * Manish on January 1, 2027. A restaurant's own admin is at /admin on that
 * restaurant's site, not here. Null takes the link off every page.
 */
export const LOGIN_HREF: string | null = "https://app.heyord.com";

/** The footer's column of links, headed with the name. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "Book a demo", href: "/demo" },
  ...(LOGIN_HREF ? [{ label: "Log in", href: LOGIN_HREF }] : []),
];

/** Where "Book a demo" leads. */
export const DEMO_HREF: string | null = "/demo";

/**
 * Where an owner writes to book a demo while the form cannot send, such as
 * hello@example.com. Manish has not chosen one, so the page names none.
 */
export const CONTACT_EMAIL: string | null = null;

/**
 * The three cost figures under the home page's opening. Hidden for now, as
 * Manish asked on January 1, 2027. Set to true to bring them back, and put
 * them back in e2e/home.spec.ts.
 */
export const SHOW_COST_STRIP: boolean = false;

/** The pricing page. */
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
