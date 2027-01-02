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
export const SOCIAL_IMAGE_ALT = `${SITE_NAME}. Online ordering on your own website. No commission. A website, ordering and rewards for your restaurant.`;

export const TAGLINE =
  "A website, online ordering and rewards for your restaurant, with no commission on food.";

export type NavLink = { label: string; href: string };

/** The header's links, in order. */
export const NAV_LINKS: NavLink[] = [
  { label: "Product", href: "/#product" },
  { label: "Compare", href: "/#cost" },
  { label: "Pricing", href: "/pricing" },
  { label: "Questions", href: "/#faq" },
  { label: "Help", href: "/help" },
];

/** The footer's column of links, headed with the name. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "Calculator", href: "/commission-calculator" },
  { label: "Book a demo", href: "/demo" },
  { label: "Help center", href: "/help" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** The pages of terms, in a row at the foot of every page. Asked for by Manish on January 1, 2027. */
export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Partner Terms and Conditions", href: "/partner-terms" },
];

/** The day the three pages of terms last changed. Change it with any of them. */
export const LEGAL_UPDATED = "2027-01-01";

/**
 * The notice at the foot of every page, in Manish's words, with Facebook's
 * company by its name today. "May" is right as long as no pixel is on the
 * site: see docs/legal-pages.md before adding one.
 */
export const FOOTER_NOTICE = [
  "This website is not part of the Facebook website or of Meta Platforms, Inc. Furthermore, this website is in no way endorsed by Facebook. Facebook is a trademark of Meta Platforms, Inc.",
  "We may use Google remarketing pixels or cookies on this website to re-engage with visitors and ensure we can reach them with relevant news and information in the future. Google may place our ads on third-party websites across the internet to communicate our message and reach the right people who have previously shown interest in our information.",
];

/** Where "Book a demo" leads. */
export const DEMO_HREF: string | null = "/demo";

/**
 * Where an owner writes: to book a demo, or about anything else. Chosen by Manish on January 1, 2027.
 */
export const CONTACT_EMAIL = "hello@heyord.com";

/**
 * The three cost figures under the home page's opening. Hidden for now, as
 * Manish asked on January 1, 2027. Set to true to bring them back, and put
 * them back in e2e/home.spec.ts.
 */
export const SHOW_COST_STRIP: boolean = false;

/**
 * A live sample restaurant where an owner can place a test order. None exists
 * yet, so the opening shows no "See a live sample" button. Put its address here
 * and in ALLOWED_EXTERNAL (scripts/check-links.ts) and the button shows.
 */
export const LIVE_SAMPLE_HREF: string | null = null;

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
