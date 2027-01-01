import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { DEMO_HREF, SITE_NAME } from "@/content/site";

/**
 * The opening: what Dishpatch is, the one call to action, and people at work in
 * a restaurant kitchen. The photo is a stock photo (docs/photos.md), so nothing
 * here may say or suggest that the people in it are customers.
 * "See a restaurant's site" from the board is left out until there is a live
 * sample site to open.
 */
export function Hero({ demoHref = DEMO_HREF }: { demoHref?: string | null }) {
  return (
    <section className="wrap flex flex-wrap items-center gap-[clamp(28px,4.8vw,64px)] pt-[clamp(32px,5.6vw,80px)] pb-[clamp(36px,5vw,64px)]">
      <div className="min-w-0 flex-[1.15_1_420px]">
        <h1 className="d h1">
          Online ordering on your own website.{" "}
          <span className="block">No commission.</span>
        </h1>
        <p className="lead mt-[18px] max-w-[31em]">
          {SITE_NAME} builds an independent restaurant its own website with
          pickup and delivery ordering, a rewards program, and a live list of
          orders for the kitchen. Guests pay you directly.
        </p>
        {demoHref && (
          <p className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={demoHref} variant="primary" size="lg">
              Book a demo
            </ButtonLink>
          </p>
        )}
      </div>
      <div className="min-w-0 flex-[1.3_1_440px]">
        <Image
          src="/photos/kitchen-team.webp"
          alt="Four cooks in a restaurant kitchen, finishing two plates together."
          width={1280}
          height={853}
          sizes="(min-width: 1280px) 590px, (min-width: 981px) 48vw, 90vw"
          preload
          fetchPriority="high"
          loading="eager"
          className="block h-auto w-full rounded-[10px]"
        />
      </div>
    </section>
  );
}
