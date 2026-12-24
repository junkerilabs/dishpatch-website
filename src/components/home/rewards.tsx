import { Shot } from "@/components/shot";

const POINTS = [
  "Points on every order, with tiers for regulars",
  "A birthday reward that sends itself",
  "Promo codes with limits and end dates",
  "See which codes were used, and export the list",
];

/** "Rewards and promo codes that bring guests back". The screenshot is dropped on a phone, as on the board. */
export function Rewards() {
  return (
    <div className="flex flex-wrap items-center gap-[clamp(24px,4.8vw,64px)]">
      <div className="min-w-0 flex-[1_1_360px]">
        <h2 className="d h2">Rewards and promo codes that bring guests back</h2>
        <p className="lead mt-3 max-w-[32em]">
          On a marketplace the guest belongs to the app. Here they join your
          rewards, and their next order comes to you.
        </p>
        <ul className="mt-[18px] max-w-[32em] list-none p-0">
          {POINTS.map((point) => (
            <li key={point} className="border-t border-line py-[10px]">
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden min-w-0 flex-[1.3_1_420px] md:block">
        <Shot
          file="admin-promos.jpg"
          alt="The rewards and promos screen: members, promo codes with how often each was used, and the rewards programme settings."
          width={1280}
          height={860}
          sizes="(min-width: 1280px) 620px, 50vw"
        />
      </div>
    </div>
  );
}
