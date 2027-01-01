import type { Metadata } from "next";
import { Booked } from "@/components/demo/booked";
import { Header } from "@/components/header";
import { Shot } from "@/components/shot";
import { pageMetadata } from "@/content/pages";

export const metadata: Metadata = pageMetadata("booked");

const LOOK_AROUND = [
  {
    file: "store-menu.webp",
    height: 900,
    alt: "The ordering page: menu categories, dishes with photos and prices, and the order summary.",
    title: "A restaurant’s ordering page",
    text: "What your guests would see and tap.",
  },
  {
    file: "admin-orders.webp",
    height: 830,
    alt: "The live orders list: one row for each open order with its status and next step.",
    title: "Live orders",
    text: "Where the kitchen sees each order and moves it along.",
  },
  {
    file: "admin-menu.webp",
    height: 860,
    alt: "The menu editor: categories on the left and a list of items with photos, prices and in-stock switches.",
    title: "The menu editor",
    text: "Where you add items, options and photos.",
  },
];

export default function DemoBookedPage() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(2rem,5.6vw,5rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <Booked />
        <h2 className="mt-[clamp(2rem,5vw,3.5rem)] text-[1.25rem] font-bold">
          Have a look around before the call
        </h2>
        <ul className="mt-[0.875rem] grid list-none grid-cols-[repeat(auto-fit,minmax(min(17.5rem,100%),1fr))] gap-[clamp(1rem,2.4vw,1.75rem)] p-0">
          {LOOK_AROUND.map(({ file, height, alt, title, text }, at) => (
            <li key={file}>
              <span className="block aspect-[16/10] overflow-hidden rounded-md border border-line">
                <Shot
                  file={file}
                  alt={alt}
                  width={1280}
                  height={height}
                  sizes="(min-width: 1600px) 24vw, (min-width: 1280px) 360px, (min-width: 701px) 30vw, 90vw"
                  first={at === 0}
                  className="rounded-none border-0"
                />
              </span>
              <b className="mt-[0.625rem] block">{title}</b>
              <span className="text-[0.9375rem] text-mut">{text}</span>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
