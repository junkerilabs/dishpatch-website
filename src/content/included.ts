// What the product does, by who uses it. Written once: the home page and the
// pricing page both show this list.
export type IncludedGroup = {
  group: string;
  items: { name: string; text: string }[];
};

export const INCLUDED: IncludedGroup[] = [
  {
    group: "For guests",
    items: [
      {
        name: "Ordering",
        text: "Pickup and delivery, item options, notes for the kitchen and tips.",
      },
      {
        name: "Checkout",
        text: "Card, Apple Pay or Google Pay, or cash at pickup and on delivery. No account needed.",
      },
      {
        name: "Order tracking",
        text: "A page that follows the order from received to ready or delivered.",
      },
      {
        name: "Accounts",
        text: "Order history and a rewards balance for guests who sign in.",
      },
    ],
  },
  {
    group: "For the kitchen",
    items: [
      {
        name: "Live orders",
        text: "Every open order in one list, from new to out for delivery, in a browser or on a tablet.",
      },
      {
        name: "Ticket printing",
        text: "Orders are accepted as they come in, and each one prints a ticket in the kitchen.",
      },
      {
        name: "Sold out",
        text: "Switch one item off for the day without touching the rest of the menu.",
      },
      {
        name: "Hours",
        text: "Regular hours, special days, and a switch that pauses online orders.",
      },
    ],
  },
  {
    group: "For the owner",
    items: [
      {
        name: "Website",
        text: "Designed and built for your restaurant by Dishpatch, on your own domain name. You change the photos, text and pop-ups.",
      },
      {
        name: "Menu",
        text: "Categories, items, option groups and photos, per location.",
      },
      {
        name: "Rewards and promo codes",
        text: "Points, tiers, a birthday reward, and codes with limits and end dates.",
      },
      {
        name: "Payments",
        text: "Payouts through your own Stripe account. Refund a whole order or one item.",
      },
      {
        name: "Reports",
        text: "Sales, best sellers, busy hours and how many orders come from regulars.",
      },
      {
        name: "Locations and team",
        text: "Several locations under one sign-in, with roles for owners, managers and staff.",
      },
    ],
  },
];
