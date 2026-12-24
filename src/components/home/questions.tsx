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
      <div className="wrap sec flex flex-wrap gap-[clamp(24px,5.6vw,80px)]">
        <div className="min-w-0 flex-[1_1_260px]">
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
        <div className="min-w-0 flex-[2.2_1_480px]">
          <Faq items={HOME_FAQ} />
        </div>
      </div>
    </section>
  );
}
