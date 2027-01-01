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
export type HeroPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focus: string;
};
export function Hero({
  demoHref = DEMO_HREF,
  photo = {
    src: "/photos/kitchen-team.webp",
    alt: "x",
    width: 1280,
    height: 853,
    focus: "50% 50%",
  },
}: {
  demoHref?: string | null;
  photo?: HeroPhoto;
}) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] md:min-h-[clamp(480px,43vw,680px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
      <div className="flex min-w-0 flex-col justify-center py-[clamp(32px,5vw,72px)] max-md:px-5 md:pr-[clamp(28px,4vw,64px)] md:pl-[max(clamp(20px,5.6vw,72px),calc((100vw-1280px)/2+72px))]">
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
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 701px) 56vw, 100vw"
          preload
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: photo.focus }}
        />
      </div>
    </section>
  );
}
