import type { Picture } from "./types";

/**
 * One picture of the real screen for an article, with made-up names and orders.
 * It stands below the first steps, or in the part with the heading `under`.
 */
export const PICTURES: Record<string, Picture & { under?: string }> = {
  "unlock-the-pos": {
    file: "unlock-the-pos",
    alt: "The locked POS with keys for the PIN, and Clock in or out below them",
    width: 1194,
    height: 834,
  },
  "clock-in-and-out": {
    file: "clock-in-and-out",
    alt: "The POS after a PIN, with the buttons Clock in and Done",
    width: 1194,
    height: 834,
  },
  "take-an-order": {
    file: "take-an-order",
    alt: "The Order page: categories on the left, items in the middle, the order with Hold and Pay on the right",
    width: 1194,
    height: 834,
  },
  "add-options-or-note": {
    file: "add-options-or-note",
    alt: "An item with its modifiers, Leave out, Kitchen note and Add to order",
    width: 753,
    height: 725,
  },
  "hold-an-order": {
    file: "hold-an-order",
    alt: "Hold, pay later: a name, a phone number, the pickup time and Hold order",
    width: 753,
    height: 477,
  },
  "order-for-later": {
    file: "order-for-later",
    alt: "A pickup time for tomorrow: days in one row and times below",
    width: 753,
    height: 795,
  },
  "add-customer-to-order": {
    file: "add-customer-to-order",
    alt: "Find customer: a search box and two people, each with Choose",
    width: 673,
    height: 336,
  },
  "find-an-order": {
    file: "find-an-order",
    alt: "The Orders page with the tabs New online, Active, Held and Recent, and the search box at the top right",
    width: 1194,
    height: 834,
  },
  "edit-an-order": {
    file: "edit-an-order",
    alt: "An order being changed, with Save changes at the bottom right",
    width: 1194,
    height: 834,
  },
  "take-cash": {
    file: "take-cash",
    alt: "A cash payment: $60.00 received, $16.50 change due, and the Accept button",
    width: 1194,
    height: 834,
  },
  "take-card": {
    file: "take-card",
    alt: "A card payment: last 4 digits, Add tip, and the button Paid by card",
    width: 1194,
    height: 834,
  },
  "record-delivery-app-payment": {
    file: "record-delivery-app-payment",
    alt: "The payment page with DoorDash chosen and its order number filled in",
    width: 1194,
    height: 834,
  },
  "fix-payment-type": {
    file: "fix-payment-type",
    alt: "Fix payment: a payment recorded as Card, with Cash chosen and the button Change to cash",
    width: 673,
    height: 352,
  },
  "refund-an-order": {
    file: "refund-an-order",
    alt: "A refund of one item, with a reason chosen and the button that shows the amount",
    width: 893,
    height: 405,
  },
  "cancel-an-order": {
    file: "cancel-an-order",
    alt: "An open order with Cancel order and Refund at the bottom right",
    width: 1194,
    height: 834,
  },
  "give-a-discount": {
    file: "give-a-discount",
    alt: "A discount of 50% on the whole order, with a reason chosen",
    width: 853,
    height: 656,
  },
  "split-a-check": {
    file: "split-a-check",
    alt: "Split check by item: one of three drinks chosen, and the button Charge $3.50",
    width: 673,
    height: 396,
  },
  "open-the-drawer": {
    file: "open-the-drawer",
    alt: "Open drawer: the starting cash typed in, and the button Open drawer",
    width: 1194,
    height: 834,
  },
  "close-the-drawer": {
    file: "close-the-drawer",
    alt: "The Drawer page with the counted cash typed in. It says $2.50 short",
    width: 1194,
    height: 834,
  },
  "cash-in-or-out": {
    file: "cash-in-or-out",
    alt: "Pay out: a reason, an amount and the button Pay out",
    width: 553,
    height: 624,
  },
  "sales-of-the-day": {
    file: "sales-of-the-day",
    alt: "Sales summary for today: payment types, sales by person, tips by person and items",
    width: 1194,
    height: 834,
  },
  "mark-item-sold-out": {
    file: "mark-item-sold-out",
    alt: "The Items page with a switch beside each item. Two items are sold out",
    width: 1194,
    height: 834,
  },
};
