import { Shot } from "@/components/shot";

const STEPS = [
  {
    title: "We design and build it",
    text: "From your menu, your photos and your brand color, on your own domain name. You see it before it goes live.",
  },
  {
    title: "You keep it current",
    text: "Change photos, text, sections and pop-ups in the admin.",
  },
  {
    title: "We make design changes",
    text: "Want a different look? Send a note from the Website screen and we change it for you.",
  },
];

/** Three sample restaurants, shown as sites Dishpatch builds. */
export const SAMPLE_SITES = [
  {
    file: "sample-corner.webp",
    restaurant: "Tony & Dee’s",
    kind: "Pizza, burgers and sandwiches",
  },
  { file: "sample-smoke.webp", restaurant: "Ash & Oak", kind: "Barbecue" },
  {
    file: "sample-saigon.webp",
    restaurant: "Saigon Steam",
    kind: "Noodle bar",
  },
];

/**
 * "We build the website. You run it." The board's "Open the site" is left out:
 * there is no live sample site yet. Each picture opens on its own instead,
 * which also lets the keyboard into the row when it swipes sideways on a phone.
 */
export function Website() {
  return (
    <section id="website" className="band">
      <div className="wrap sec">
        <div className="flex flex-wrap items-start gap-[clamp(1.25rem,4.8vw,4rem)]">
          <div className="min-w-0 flex-[1_1_21.25rem]">
            <h2 className="d h2">
              We build the website. <span className="block">You run it.</span>
            </h2>
            <p className="lead mt-3 max-w-[30em]">
              You do not pick a template and fill it in. We design the site
              around your restaurant and hand it over ready to take orders.
            </p>
          </div>
          <ol className="m-0 min-w-0 flex-[1.3_1_26.25rem] list-none p-0">
            {STEPS.map(({ title, text }, index) => (
              <li
                key={title}
                className="flex gap-4 border-t border-line py-[0.875rem]"
              >
                <span className="m pt-[3px] text-[0.875rem]" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>
                  <b className="block">{title}</b>
                  <span className="text-[1rem] text-ink2">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <ul className="swp mt-[clamp(1.5rem,3.6vw,2.75rem)] mb-0 list-none grid-cols-3 max-md:flex md:grid gap-[clamp(1rem,2.4vw,1.75rem)] pl-0">
          {SAMPLE_SITES.map(({ file, restaurant, kind }) => (
            <li key={file}>
              <a
                href={`/shots/${file.replace(".webp", "-1280.webp")}`}
                className="block"
              >
                <Shot
                  file={file}
                  alt={`The home page of ${restaurant}, a sample restaurant site. Opens the picture on its own.`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1600px) 24vw, (min-width: 1280px) 360px, (min-width: 701px) 28vw, 78vw"
                />
              </a>
              <b className="mt-[0.625rem] block">{kind}</b>
            </li>
          ))}
        </ul>
        <p className="mt-[0.875rem] text-[0.9375rem] text-mut">
          Three sample restaurants. Behind each one are the same ordering,
          rewards and admin.
        </p>
      </div>
    </section>
  );
}
