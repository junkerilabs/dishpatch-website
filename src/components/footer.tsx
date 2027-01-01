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
      <div className="wrap pt-[clamp(32px,4vw,56px)] pb-6">
        <div className="flex flex-wrap gap-x-[clamp(24px,6vw,96px)] gap-y-7">
          <div className="flex-[1_1_280px]">
            <Logo height={28} />
            <p className="mt-3 max-w-[26em] text-[16px] text-ink2">{TAGLINE}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-1 inline-flex min-h-[40px] items-center text-[16px] font-semibold"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          {links.length > 0 && (
            <nav
              aria-label={SITE_NAME}
              className="max-w-[420px] flex-[1_1_280px]"
            >
              <h2 className="eb">{SITE_NAME}</h2>
              <ul className="mt-2 grid list-none grid-cols-2 gap-x-6 p-0">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-[40px] items-center text-[16px] font-semibold no-underline hover:opacity-80"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <p className="mt-7 border-t border-line pt-4 text-[14px] text-mut">
          © {year} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
