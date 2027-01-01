import Link from "next/link";
import {
  CONTACT_EMAIL,
  FOOTER_LINKS,
  type NavLink,
  SITE_NAME,
  TAGLINE,
} from "@/content/site";
import { Logo } from "./logo";

/**
 * The footer. It links only to pages that exist. Privacy and terms pages are
 * not designed yet, so they are not here.
 */
export function Footer({
  links = FOOTER_LINKS,
  year = new Date().getFullYear(),
}: {
  links?: NavLink[];
  year?: number;
}) {
  return (
    <footer className="border-t border-line bg-card">
      <div className="wrap pt-[clamp(2rem,4vw,3.5rem)] pb-6">
        <div className="flex flex-wrap gap-x-[clamp(1.5rem,6vw,6rem)] gap-y-7">
          <div className="flex-[1_1_17.5rem]">
            <Logo className="h-7 w-[5.8125rem]" />
            <p className="mt-3 max-w-[26em] text-[1rem] text-ink2">{TAGLINE}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-1 inline-flex min-h-[2.5rem] items-center text-[1rem] font-semibold"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          {links.length > 0 && (
            <nav
              aria-label={SITE_NAME}
              className="max-w-[26.25rem] flex-[1_1_17.5rem]"
            >
              <h2 className="eb">{SITE_NAME}</h2>
              <ul className="mt-2 grid list-none grid-cols-2 gap-x-6 p-0">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-[2.5rem] items-center text-[1rem] font-semibold no-underline hover:opacity-80"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <p className="mt-7 border-t border-line pt-4 text-[0.875rem] text-mut">
          © {year} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
