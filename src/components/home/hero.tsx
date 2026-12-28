import { ButtonLink } from "@/components/button";
import { CaptionedShot } from "@/components/shot";
import { DEMO_HREF, SITE_NAME } from "@/content/site";

/**
 * The opening: what Dishpatch is, the one call to action, and a real restaurant
 * site. "See a restaurant's site" from the board is left out until there is a
 * live sample site to open.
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
          pickup and delivery ordering, a rewards programme, and a live list of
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
      <CaptionedShot
        className="flex-[1.2_1_440px]"
        file="store-home.webp"
        alt={`The home page of a restaurant site on ${SITE_NAME}: a photo of rice and curry, the headline “Dal bhat, momo and sekuwa, cooked fresh every day” and a button to order pickup.`}
        width={1280}
        height={820}
        sizes="(min-width: 1280px) 590px, (min-width: 981px) 46vw, 90vw"
        first
        caption="Namche Kitchen, a sample restaurant"
      />
    </section>
  );
}
