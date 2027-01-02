import { MoreLink } from "@/components/button";
import { Faq } from "@/components/faq";
import { HOME_FAQ } from "@/content/home-faq";
import { DEMO_HREF } from "@/content/site";

/** "Questions owners ask". */
export function Questions({
  demoHref = DEMO_HREF,
}: {
  demoHref?: string | null;
}) {
  return (
    <section id="faq" className="border-t border-line bg-card">
      <div className="wrap sec flex flex-wrap gap-[clamp(1.5rem,5.6vw,5rem)]">
        <div className="min-w-0 flex-[1_1_16.25rem]">
          <h2 className="d h2">Questions owners ask</h2>
          <p className="lead mt-3 max-w-[24em]">
            Not answered here? Ask on a call.
          </p>
          {demoHref && (
            <p className="mt-2">
              <MoreLink href={demoHref}>Book a demo</MoreLink>
            </p>
          )}
        </div>
        <div className="min-w-0 flex-[2.2_1_30rem]">
          <Faq items={HOME_FAQ} />
        </div>
      </div>
    </section>
  );
}
