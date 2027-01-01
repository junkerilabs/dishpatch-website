import { MoreLink } from "@/components/button";
import { DEMO_HREF } from "@/content/site";

const STEPS = [
  {
    title: "Add your menu",
    text: "Categories, items, option groups and photos.",
  },
  {
    title: "Connect payouts",
    text: "Connect a Stripe account so card payments reach your bank.",
  },
  {
    title: "Check your website",
    text: "We build it. You add photos and text, then verify your domain name.",
  },
  {
    title: "Set hours and switch on",
    text: "Hours, delivery zones and the kitchen printer. Then take orders.",
  },
];

/**
 * "Getting live" in four steps. The board links each step to its admin screen;
 * those links are left out because an owner has no account yet.
 */
export function GettingLive({
  demoHref = DEMO_HREF,
}: {
  demoHref?: string | null;
}) {
  return (
    <section className="wrap sec" aria-labelledby="getting-live-heading">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-[0.625rem]">
        <div>
          <h2 id="getting-live-heading" className="d h2">
            Getting live
          </h2>
          <p className="lead mt-3 max-w-[36em]">
            You reach out, we open your account and build your site. After that
            it is four jobs, each on its own screen in the admin.
          </p>
        </div>
        {demoHref && (
          <MoreLink href={demoHref}>Reach out to get set up</MoreLink>
        )}
      </div>
      <ol className="mt-[clamp(1.25rem,3vw,2.25rem)] mb-0 grid list-none grid-cols-1 gap-x-[clamp(1rem,2.4vw,1.75rem)] pl-0 md:grid-cols-4">
        {STEPS.map(({ title, text }, index) => (
          <li key={title} className="border-t-2 border-ink pt-4 pb-5">
            <span className="m text-[0.875rem]" aria-hidden="true">
              0{index + 1}
            </span>
            <h3 className="mt-2 text-[1.1875rem] font-bold">{title}</h3>
            <p className="mt-[0.375rem] text-[1rem] text-ink2">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
