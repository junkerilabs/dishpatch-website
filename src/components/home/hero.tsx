import Image from "next/image";
import { ButtonLink } from "@/components/button";
import {
  DEMO_HREF,
  LIVE_SAMPLE_HREF,
  PRICING_HREF,
  SITE_NAME,
} from "@/content/site";
import {
  COMPETITOR,
  LATER_MONTHLY_CENTS,
  PLAN_CENTS,
  percent,
  price,
} from "@/lib/pricing";

/**
 * The opening: what Dishpatch is, the one call to action, and a cook at work in
 * a restaurant kitchen. On a wide screen the photo runs to the page's right
 * edge; on a phone it fills the width under the text. It is a stock photo
 * (docs/photos.md), so nothing here may say or suggest that the cook is a
 * customer. "See a live sample" shows once there is one to open.
 */
export function Hero({
  demoHref = DEMO_HREF,
  sampleHref = LIVE_SAMPLE_HREF,
  pricingHref = PRICING_HREF,
}: {
  demoHref?: string | null;
  sampleHref?: string | null;
  pricingHref?: string | null;
}) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1 className="d h1">
          Online ordering on your own website.{" "}
          <span className="block">No commission.</span>
        </h1>
        <p className="mt-[1.125rem] max-w-[29em] text-[clamp(1.0625rem,1.5vw,1.1875rem)] font-bold">
          Website, online ordering and rewards from {price(PLAN_CENTS.monthly)}{" "}
          a month{LATER_MONTHLY_CENTS !== null && " for early adopters"}. No
          commission. No {percent(COMPETITOR.guestPercent)} guest fee. Keep your
          current POS.
        </p>
        {(demoHref || sampleHref || pricingHref) && (
          <p className="mt-5 flex flex-wrap gap-2">
            {demoHref && (
              <ButtonLink href={demoHref} variant="primary" size="lg">
                Book a demo
              </ButtonLink>
            )}
            {sampleHref && (
              <ButtonLink href={sampleHref} variant="outline" size="lg">
                See a live sample
              </ButtonLink>
            )}
            {pricingHref && (
              <ButtonLink href={pricingHref} variant="outline" size="lg">
                See pricing
              </ButtonLink>
            )}
          </p>
        )}
        <p className="lead mt-5 max-w-[31em]">
          {SITE_NAME} builds an independent restaurant its own website with
          pickup and delivery ordering, a rewards program, and a live list of
          orders for the kitchen. Guests pay you directly.
        </p>
      </div>
      <div className="relative min-w-0 max-md:aspect-[5/4]">
        <Image
          src="/photos/kitchen-flame.webp"
          alt="A cook laughs as flames rise from the pan in a restaurant kitchen."
          width={1280}
          height={1024}
          sizes="(min-width: 1024px) 72vw, (min-width: 701px) 52vw, (min-width: 427px) 96vw, 100vw"
          preload
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-[62%_40%]"
        />
      </div>
    </section>
  );
}
