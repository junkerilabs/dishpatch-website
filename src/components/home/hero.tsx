import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { DEMO_HREF, SITE_NAME } from "@/content/site";

/**
 * The opening: what Dishpatch is, the one call to action, and a cook at work in
 * a restaurant kitchen. On a wide screen the photo runs to the page's right
 * edge; on a phone it fills the width under the text. It is a stock photo
 * (docs/photos.md), so nothing here may say or suggest that the cook is a
 * customer. "See a restaurant's site" from the board is left out until there is
 * a live sample site to open.
 */
export function Hero({ demoHref = DEMO_HREF }: { demoHref?: string | null }) {
  return (
    <section className="hero">
      <div className="hero-text">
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
      <div className="relative min-w-0 max-md:aspect-[5/4]">
        <Image
          src="/photos/kitchen-flame.webp"
          alt="A cook laughs as flames rise from the pan in a restaurant kitchen."
          width={1280}
          height={1024}
          sizes="(min-width: 701px) 52vw, 100vw"
          preload
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-[62%_40%]"
        />
      </div>
    </section>
  );
}
