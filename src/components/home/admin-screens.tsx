import { Shot } from "@/components/shot";
import { Panel, Pick, Switcher } from "@/components/switcher";

export const ADMIN_SCREENS = [
  {
    name: "Menu",
    file: "admin-menu.jpg",
    height: 860,
    alt: "The menu editor: categories on the left and a table of items with prices and sold-out switches.",
    text: "Categories, items, option groups and photos. One switch marks an item sold out for the day.",
  },
  {
    name: "Reports",
    file: "admin-reports.jpg",
    height: 900,
    alt: "The reports screen: sales for the period, best-selling items, busy hours and orders from returning guests.",
    text: "Sales, best sellers, busy hours and how many orders come from regulars, for any period.",
  },
  {
    name: "Payments",
    file: "admin-payments.jpg",
    height: 900,
    alt: "The payments screen: payouts from Stripe with their dates and amounts, and the orders inside them.",
    text: "Every payout from Stripe with the orders inside it. Refund a whole order or a single item.",
  },
] as const;

/**
 * The Menu / Reports / Payments switcher: one choice changes the screenshot and
 * the text together. Desktop only, as on the board. The board's "Open the menu
 * editor" links are left out: an owner has no admin to open yet.
 */
export function AdminScreens() {
  return (
    <Switcher className="hidden flex-wrap items-center gap-[clamp(24px,4.8vw,64px)] md:flex">
      <div className="min-w-0 flex-[1.3_1_420px]">
        {ADMIN_SCREENS.map((screen, index) => (
          <Panel key={screen.name} a={index}>
            <Shot
              file={screen.file}
              alt={screen.alt}
              width={1280}
              height={screen.height}
              sizes="(min-width: 1280px) 620px, 50vw"
            />
          </Panel>
        ))}
      </div>
      <div className="min-w-0 flex-[1_1_360px]">
        <h2 className="d h2">Menu, reports and payouts in the same admin</h2>
        <p className="lead mt-3 max-w-[32em]">
          One sign-in for the owner, the manager and the kitchen.
        </p>
        <div className="mt-5">
          <Pick
            name="admin-screen"
            legend="Show me"
            options={ADMIN_SCREENS.map((screen) => screen.name)}
          />
        </div>
        {ADMIN_SCREENS.map((screen, index) => (
          <Panel key={screen.name} a={index}>
            <p className="mt-[18px] max-w-[32em] border-t border-line pt-4">
              {screen.text}
            </p>
          </Panel>
        ))}
      </div>
    </Switcher>
  );
}
