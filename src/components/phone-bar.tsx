import type { ReactNode } from "react";
import { DEMO_HREF } from "@/content/site";
import { ButtonLink } from "./button";

/**
 * The part of a page where a phone keeps two buttons at the bottom of the
 * screen. The bar is the last thing in this part and sticks to the bottom
 * while the part is on the screen, so it stays away from the opening and the
 * closing call, which have the same buttons. It needs no script.
 */
export function PhoneBarArea({
  children,
  pricingHref = null,
  demoHref = DEMO_HREF,
}: {
  children: ReactNode;
  /** Leave out on the pricing page itself. */
  pricingHref?: string | null;
  demoHref?: string | null;
}) {
  return (
    <div>
      {children}
      {(pricingHref || demoHref) && (
        <nav aria-label="Pricing and demo" className="phone-bar md:hidden">
          {pricingHref && (
            <ButtonLink href={pricingHref} variant="outline">
              See pricing
            </ButtonLink>
          )}
          {demoHref && (
            <ButtonLink href={demoHref} variant="primary">
              Book a demo
            </ButtonLink>
          )}
        </nav>
      )}
    </div>
  );
}
