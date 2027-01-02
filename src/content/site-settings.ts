// The two settings that change at launch. Both come from the environment at
// build time, so nothing in the code has the site's address typed in.
//
//   NEXT_PUBLIC_SITE_URL       the site's address, such as https://www.example.com.
//                              Cloudflare's build fails without it.
//   NEXT_PUBLIC_ALLOW_SEARCH   "true" lets search engines in. Anything else,
//                              or nothing, tells them to stay out.

type Env = Record<string, string | undefined>;

/** Used for links in the sitemap and social tags while no address is set. Never a real address. */
export const LOCAL_SITE_URL = "http://localhost:4322";

/** The site's address without a trailing slash, or null when it is not set. */
export function siteUrl(env: Env = process.env): string | null {
  const value = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) {
    // Cloudflare's build sets WORKERS_CI. What it builds goes online at once,
    // so it never falls back to the local address.
    if (env.WORKERS_CI)
      throw new Error(
        'NEXT_PUBLIC_SITE_URL is not set. The build that goes online needs the site\'s address. See README, "Online".',
      );
    return null;
  }
  const url = new URL(value);
  if (url.protocol !== "https:" && url.hostname !== "localhost")
    throw new Error("NEXT_PUBLIC_SITE_URL must start with https://");
  return url.origin;
}

/** True only when search engines are let in. That needs the site's address too. */
export function searchAllowed(env: Env = process.env): boolean {
  if (env.NEXT_PUBLIC_ALLOW_SEARCH !== "true") return false;
  if (!siteUrl(env))
    throw new Error(
      "NEXT_PUBLIC_ALLOW_SEARCH is true but NEXT_PUBLIC_SITE_URL is not set. Search engines need the site's address.",
    );
  return true;
}
