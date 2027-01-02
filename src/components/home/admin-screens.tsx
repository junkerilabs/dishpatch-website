import { Shot } from "@/components/shot";
import { Panel, Pick, Switcher } from "@/components/switcher";

export const ADMIN_SCREENS = [
  {
    name: "Menu",
    file: "admin-menu.webp",
    height: 860,
    alt: "The menu editor: categories on the left and a list of items with photos, prices and in-stock switches.",
    text: "Categories, items, option groups and photos. One switch marks an item sold out for the day.",
  },
  {
    name: "Reports",
    file: "admin-reports.webp",
    height: 900,
    alt: "The reports screen: sales, orders and the average order for 30 days, food and drink for each day, and the hours when orders come in.",
    text: "Sales and orders for each day.",
  },
  {
    name: "Payments",
    file: "admin-payments.webp",
    height: 900,
    alt: "The payments screen: the next payout, the month’s payouts and card fees, a list of payouts with their card sales, fees and refunds, and recent refunds.",
    text: "Card payments go to your own Stripe account. Refund a whole order or a single item.",
  },
] as const;

/**
 * The Menu / Reports / Payments switcher: one choice changes the screenshot and
 * the text together. Desktop only, as on the board. The board's "Open the menu
 * editor" links are left out: an owner has no admin to open yet.
 */
export function AdminScreens() {
  return (
    <Switcher className="hidden flex-wrap items-center gap-[clamp(1.5rem,4.8vw,4rem)] md:flex">
      <div className="min-w-0 flex-[1.3_1_26.25rem]">
        {ADMIN_SCREENS.map((screen, index) => (
          <Panel key={screen.name} a={index}>
            <Shot
              file={screen.file}
              alt={screen.alt}
              width={1280}
              height={screen.height}
              sizes="(min-width: 1600px) 41vw, (min-width: 1280px) 620px, 50vw"
            />
          </Panel>
        ))}
      </div>
      <div className="min-w-0 flex-[1_1_22.5rem]">
        <h2 className="d h2">Menu, reports and payments in the same admin</h2>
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
            <p className="mt-[1.125rem] max-w-[32em] border-t border-line pt-4">
              {screen.text}
            </p>
          </Panel>
        ))}
      </div>
    </Switcher>
  );
}
