import { Shot } from "@/components/shot";

const POINTS = [
  "Pickup and delivery, with your own zones, fees and minimums",
  "Card, Apple Pay or Google Pay, or cash if you allow it",
  "No account needed. The guest gets a link to follow the order",
  "Promo codes, rewards and tips at checkout",
];

/** "A site your guests can order from", with two phone screenshots. */
export function Ordering() {
  const phone = "w-[46%] max-w-[15.625rem] rounded-[0.875rem]";
  const sizes = "(min-width: 1600px) 16vw, (min-width: 701px) 250px, 42vw";
  return (
    <div className="flex flex-wrap items-center gap-[clamp(1.5rem,4.8vw,4rem)]">
      <figure className="m-0 min-w-0 flex-[1_1_20rem]">
        <div className="flex items-start justify-center gap-[clamp(0.625rem,1.6vw,1.25rem)]">
          <Shot
            file="phone-home.webp"
            alt="A restaurant’s site on a phone: the photo, the headline and a button to order pickup."
            width={390}
            height={800}
            sizes={sizes}
            className={phone}
          />
          <Shot
            file="phone-checkout.webp"
            alt="Checkout on a phone: the order’s total, where and when to pick it up, and the guest’s details."
            width={390}
            height={800}
            sizes={sizes}
            className={`${phone} mt-[clamp(1.25rem,4vw,3rem)]`}
          />
        </div>
        <figcaption className="mt-3 text-center text-[0.875rem] text-mut">
          Namche Kitchen, a sample restaurant
        </figcaption>
      </figure>
      <div className="min-w-0 flex-[1_1_23.75rem]">
        <h2 className="d h2">A site your guests can order from</h2>
        <p className="lead mt-3 max-w-[32em]">
          Menu first, three steps to pay, and it reads the same on a phone as on
          a laptop. The order goes to your kitchen and nowhere else.
        </p>
        <ul className="mt-[1.125rem] max-w-[32em] list-none p-0">
          {POINTS.map((point) => (
            <li key={point} className="border-t border-line py-[0.625rem]">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
