import { Shot } from "@/components/shot";

const POINTS = [
  "Orders are accepted as they come in, and a ticket can print in the kitchen.",
  "One button moves an order to its next step, and the guest’s tracking page changes with it.",
  "When the kitchen is behind, one switch pauses online orders.",
];

/** "Every order in one list", with the live orders screenshot. */
export function LiveOrders() {
  return (
    <div>
      <h2 className="d h2">Every order in one list</h2>
      <p className="lead mt-3 max-w-[36em]">
        Open orders from every location, new ones first, in a browser or on a
        tablet by the pass.
      </p>
      {/* On a phone the screenshot keeps a readable size and scrolls sideways.
          The link gives the keyboard a way into that box, and opens the
          picture on its own for a closer look. */}
      <div className="wide mt-[clamp(1.125rem,2.8vw,2rem)]">
        <a
          href="/shots/admin-orders-1280.webp"
          className="block min-w-[38.75rem] md:min-w-0"
        >
          <Shot
            file="admin-orders.webp"
            alt="The live orders list: one row for each open order with its number, guest, items, total, status and a button for the next step. Opens the picture on its own."
            width={1280}
            height={830}
            sizes="(min-width: 1600px) 75vw, (min-width: 1280px) 1136px, (min-width: 701px) 89vw, 620px"
          />
        </a>
      </div>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-x-[clamp(1.25rem,3.2vw,2.5rem)] p-0">
        {POINTS.map((point, index) => (
          <li key={point} className="flex gap-3 border-b border-line py-4">
            <span className="m" aria-hidden="true">
              {index + 1}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
