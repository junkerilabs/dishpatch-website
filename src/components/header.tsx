import Link from "next/link";
import {
  DEMO_HREF,
  LOGIN_HREF,
  NAV_LINKS,
  type NavLink,
  SITE_NAME,
} from "@/content/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { PhoneMenu } from "./phone-menu";

type HeaderProps = {
  /** The label of the link for the page being shown, if it has one. */
  current?: string;
  links?: NavLink[];
  demoHref?: string | null;
  loginHref?: string | null;
};

/**
 * The header. "Log in" is a quiet link beside Book a demo from a tablet up, and
 * the last line of the menu on a phone. Under 900 px the links don't fit beside
 * it, so they are in the menu.
 */
export function Header({
  current,
  links = NAV_LINKS,
  demoHref = DEMO_HREF,
  loginHref = LOGIN_HREF,
}: HeaderProps) {
  const menuLinks = loginHref
    ? [...links, { label: "Log in", href: loginHref }]
    : links;
  return (
    <header className="relative border-b border-line bg-paper">
      <div className="wrap flex min-h-[68px] items-center gap-2 sm:gap-4">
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
            className="ml-5 hidden gap-1 font-semibold min-[900px]:flex"
          >
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={label === current ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center px-3 decoration-2 underline-offset-[6px] hover:opacity-80 ${
                  label === current ? "underline" : "no-underline"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        <span className="flex-1" />
        {loginHref && (
          <span className="hidden md:block">
            <a
              href={loginHref}
              className="inline-flex min-h-[44px] items-center px-3 font-semibold no-underline decoration-2 underline-offset-[6px] hover:opacity-80"
            >
              Log in
            </a>
          </span>
        )}
        {demoHref && (
          <ButtonLink href={demoHref} variant="ink">
            Book a demo
          </ButtonLink>
        )}
        {menuLinks.length > 0 && <PhoneMenu links={menuLinks} />}
      </div>
    </header>
  );
}
