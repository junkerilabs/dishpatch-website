import type { Metadata } from "next";
import { Booked } from "@/components/demo/booked";
import { Header } from "@/components/header";
import { Shot } from "@/components/shot";

export const metadata: Metadata = {
  title: "Demo booked · Dishpatch",
  // A page about one owner's call has no place in search results.
  robots: { index: false, follow: false },
};

const LOOK_AROUND = [
  {
    file: "store-menu.jpg",
    height: 900,
    alt: "The ordering page: menu categories, dishes with photos and prices, and the order summary.",
    title: "A restaurant’s ordering page",
    text: "What your guests would see and tap.",
  },
  {
    file: "admin-orders.jpg",
    height: 830,
    alt: "The live orders list: one row for each open order with its status and next step.",
    title: "Live orders",
    text: "Where the kitchen sees each order and moves it along.",
  },
  {
    file: "admin-menu.jpg",
    height: 860,
    alt: "The menu editor: categories on the left and a table of items with prices and stock switches.",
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
        className="wrap pt-[clamp(32px,5.6vw,80px)] pb-[clamp(44px,6.4vw,88px)]"
      >
        <Booked />
        <h2 className="mt-[clamp(32px,5vw,56px)] text-[20px] font-bold">
          Have a look around before the call
        </h2>
        <ul className="mt-[14px] grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[clamp(16px,2.4vw,28px)] p-0">
          {LOOK_AROUND.map(({ file, height, alt, title, text }) => (
            <li key={file}>
              <span className="block aspect-[16/10] overflow-hidden rounded-md border border-line">
                <Shot
                  file={file}
                  alt={alt}
                  width={1280}
                  height={height}
                  sizes="(min-width: 1280px) 360px, (min-width: 701px) 30vw, 90vw"
                  className="rounded-none border-0"
                />
              </span>
              <b className="mt-[10px] block">{title}</b>
              <span className="text-[15px] text-mut">{text}</span>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
