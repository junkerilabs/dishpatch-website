import Link from "next/link";
import { DEMO_HREF, NAV_LINKS, type NavLink, SITE_NAME } from "@/content/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { PhoneMenu } from "./phone-menu";

type HeaderProps = {
  /** The label of the link for the page being shown, if it has one. */
  current?: string;
  links?: NavLink[];
  demoHref?: string | null;
};

/** The header. There is no "Sign in": each restaurant's admin is on its own site. */
export function Header({
  current,
  links = NAV_LINKS,
  demoHref = DEMO_HREF,
}: HeaderProps) {
  return (
    <header className="relative border-b border-line bg-paper">
      <div className="wrap flex min-h-[4.25rem] items-center gap-2 sm:gap-4">
        <Link
          href="/"
          aria-label={`${SITE_NAME} home`}
          className="no-underline"
        >
          <Logo />
        </Link>
        {links.length > 0 && (
          <nav
            aria-label="Main"
            className="ml-5 hidden gap-1 font-semibold md:flex"
          >
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={label === current ? "page" : undefined}
                className={`inline-flex min-h-[2.75rem] items-center px-3 decoration-2 underline-offset-[0.375rem] hover:opacity-80 ${
                  label === current ? "underline" : "no-underline"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        <span className="flex-1" />
        {demoHref && (
          <ButtonLink href={demoHref} variant="ink">
            Book a demo
          </ButtonLink>
        )}
        {links.length > 0 && <PhoneMenu links={links} />}
      </div>
    </header>
  );
}
