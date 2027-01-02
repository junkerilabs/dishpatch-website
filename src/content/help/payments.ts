import type { HelpArticle } from "./types";

export const PAYMENTS: HelpArticle[] = [
  {
    slug: "take-cash",
    title: "How do I take a cash payment?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Pay**, choose **Cash**, enter what the guest gave you and press **Accept**. The POS shows the change due.",
    parts: [
      {
        steps: [
          "On the order, press **Pay**. For a held order, press **Orders**, then **Take payment** beside it.",
          "Choose **Cash**.",
          "Enter the cash you received, or press **Exact** or one of the amounts beside it.",
          "Under **Receipt**, choose **Print** or **No receipt**.",
          "Press the **Accept** button, which shows the amount.",
          "Give the guest the amount under **Change due**.",
        ],
      },
      {
        heading: "If the POS asks you to open the drawer",
        text: "Cash needs an open drawer. The first cash payment of the day asks for it.",
        steps: [
          "Count the cash that's in the drawer.",
          "Enter it under **Starting cash**.",
          "Press **Open drawer**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If the change is $100 or more, the POS asks you to check. If it's right, press **Amount is correct**.",
          "You can take cash while the POS is offline. The payment is saved on this POS and sent when you're back online.",
        ],
      },
    ],
    words: [
      "money",
      "bills",
      "coins",
      "tender",
      "cashier",
      "checkout",
      "till",
      "register",
      "exact amount",
      "starting cash",
    ],
    related: [
      "take-card",
      "split-a-check",
      "open-the-drawer",
      "fix-payment-type",
    ],
  },
  {
    slug: "take-card",
    title: "How do I take a card payment?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Pay**. Charge the card on your own terminal and record it under **Card**, or use a connected reader with **Card reader**.",
    parts: [
      {
        heading: "On your own card terminal",
        text: "The POS doesn't charge the card. It only records what your terminal charged.",
        steps: [
          "On the order, press **Pay**.",
          "Choose **Card**. If a reader is connected to the POS, choose **Card terminal**.",
          "Charge the amount on your card terminal.",
          "If you want, enter the last 4 digits or the slip number. Never type the full card number.",
          "If the guest left a tip on the slip, press **Add tip**.",
          "Press **Paid by card**.",
        ],
      },
      {
        heading: "On a reader connected to the POS",
        steps: [
          "On the order, press **Pay** and choose **Card reader**.",
          "Under **Tip**, choose **Ask on the reader** or **Don't ask**.",
          "Press the **Charge** button, which shows the amount.",
          "The guest taps, inserts or swipes the card on the reader.",
          "Wait until the POS says that the order is paid.",
        ],
      },
      {
        heading: "If the card is declined",
        points: [
          "Nothing was charged. Press **Try again** for the same or another card.",
          "To take cash or something else, press **Use another payment method**.",
        ],
      },
      {
        heading: "Connect a reader",
        text: "This needs card payments connected in the admin, a Stripe card reader, and a manager or owner PIN.",
        steps: [
          "On the POS, press **Settings**.",
          "Under **Card readers**, press **Add reader**.",
          "On the reader, swipe from the left edge, press **Settings**, then **Generate pairing code**.",
          "On the POS, enter the **Pairing code** and a **Name**, and press **Add reader**.",
        ],
      },
    ],
    words: [
      "credit",
      "debit",
      "visa",
      "swipe",
      "chip",
      "tap to pay",
      "contactless",
      "apple pay",
      "stripe",
      "machine",
      "mastercard",
    ],
    related: [
      "add-a-tip",
      "connect-card-payments",
      "fix-payment-type",
      "refund-an-order",
    ],
  },
  {
    slug: "refund-an-order",
    title: "How do I refund an order?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open the order and press **Refund**. A manager or owner has to approve it with their PIN.",
    needs: [
      "A manager or owner PIN. Staff can start a refund but not finish it.",
    ],
    parts: [
      {
        steps: [
          "Press **Orders** and open the order. Finished orders are under **Recent**.",
          "Press **Refund**. If guests split the check, press **Refund** beside the right payment.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
          "Choose **Everything**, **Some items** or **An amount**.",
          "Choose a reason. For **Other**, type the details.",
          "Press the button that shows the amount.",
          "Do what the screen says, such as giving the guest the cash, and press **Done**.",
        ],
      },
      {
        heading: "Where the money comes from",
        points: [
          "Cash: out of this POS's drawer, which has to be open.",
          "Card on your own terminal: refund it on the terminal first. The POS only records it.",
          "Card on a connected reader: back to the guest's card.",
          "Gift card: back to the gift card.",
          "Grubhub, DoorDash or Uber Eats: the service pays the guest back. The POS only records it.",
          "Paid online by card: refund it in the admin, under **Orders**.",
        ],
      },
      {
        heading: "Limits",
        points: [
          "A manager can refund up to $50 in a day. Above that, press **Ask an owner**, and an owner enters their PIN.",
          "A refund of some items includes their tax.",
        ],
      },
    ],
    words: [
      "money back",
      "return",
      "reimburse",
      "give back",
      "reverse",
      "void",
      "chargeback",
      "partial",
      "refound",
      "unhappy guest",
    ],
    related: [
      "cancel-an-order",
      "fix-payment-type",
      "take-orders-in-admin",
      "find-an-order",
    ],
  },
  {
    slug: "split-a-check",
    title: "How do I split a check?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Split check** and choose **Evenly**, **By item** or **An amount**. Each guest can pay a different way.",
    parts: [
      {
        steps: [
          "On the order or the payment screen, press **Split check**.",
          "Choose **Evenly**, **By item** or **An amount**.",
          "Set the number of guests, the items or the amount for the first guest.",
          "Press the **Charge** button, which shows what this guest pays.",
          "Take the payment in cash, by card or another way.",
          "Press **Next payment** for the next guest.",
          "Split by item or amount? Press **Split check** again for each guest. The last guest pays what's left.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "It stays one order and one kitchen ticket. Pressing **Split check** on a new order sends it to the kitchen.",
          "**Print guest receipt** prints one guest's part. **Print full receipt** prints the whole order.",
          "If a guest pays later, the order waits under **Orders**, **Active**, and shows what's still due.",
          "A DoorDash, Grubhub or Uber Eats payment can't be split.",
          "When the POS is offline, you can split only by item. Each check goes to the kitchen as its own order.",
        ],
      },
    ],
    words: [
      "separate checks",
      "divide",
      "share the bill",
      "go dutch",
      "half",
      "two cards",
      "several payments",
      "partial payment",
      "spilt",
    ],
    related: [
      "split-a-table-check",
      "take-cash",
      "take-card",
      "reprint-or-email-receipt",
    ],
  },
  {
    slug: "reprint-or-email-receipt",
    title: "How do I reprint or email a receipt?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open the order, and press **Reprint receipt** or **Email receipt**. You can do it as often as you like.",
    needs: ["Printing needs a receipt printer."],
    parts: [
      {
        heading: "Print it again",
        steps: [
          "Press **Orders** and open the order. Finished orders are under **Recent**.",
          "Press **Reprint receipt**. If the order isn't paid yet, the button is **Print check**.",
        ],
      },
      {
        heading: "Email it",
        steps: [
          "Press **Orders** and open the order.",
          "Press **Email receipt**.",
          "Press the button with the guest's address, or type an address.",
          "For an address you typed, press **Send receipt**.",
        ],
      },
      {
        points: [
          "An address you type is used for this receipt only. It isn't saved.",
          "Right after a payment, **Print receipt** and **Email receipt** are on the same screen.",
          "**Reprint kitchen ticket** prints the ticket again on your kitchen printer, if you have one.",
        ],
      },
    ],
    words: [
      "copy",
      "duplicate",
      "bill",
      "invoice",
      "proof of payment",
      "reciept",
      "send",
      "mail",
      "print again",
      "kitchen ticket",
    ],
    related: [
      "print-receipt-automatically",
      "printer-does-not-print",
      "connect-receipt-printer-to-pos",
      "find-an-order",
    ],
  },
  {
    slug: "record-delivery-app-payment",
    title: "How do I record a DoorDash or Grubhub payment?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Take the order on the POS, press **Pay** and choose the service, such as **DoorDash**. Nothing is charged.",
    needs: [
      "The service is on in the admin, under **Settings**, **Payment methods**.",
    ],
    parts: [
      {
        steps: [
          "Press **Order** and enter the items.",
          "Press **Pay**.",
          "Choose **Grubhub**, **DoorDash** or **Uber Eats**.",
          "If you want, type the service's order number.",
          "Press the button that says it's paid, such as **Paid by DoorDash**.",
        ],
      },
      {
        points: [
          "This is for orders you type in yourself. If an order came in by itself, it's already paid, so don't type it again.",
          "If you see **Possible duplicate order**, press **Don't send** when it's the same order.",
          "The service pays for the whole order, so you can't split it.",
          "If you refund it, the service pays the guest back. The POS only records it.",
          "Your own payment methods, such as a voucher, work the same way.",
        ],
      },
    ],
    words: [
      "uber eats",
      "ubereats",
      "door dash",
      "grub hub",
      "third party",
      "delivery app",
      "marketplace",
      "voucher",
      "custom tender",
      "house account",
    ],
    related: [
      "payment-methods",
      "email-orders-from-doordash-grubhub",
      "take-an-order",
      "fix-payment-type",
    ],
  },
  {
    slug: "add-a-tip",
    title: "How do I add a tip to a card payment?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Choose **Card**, press **Add tip** and enter the tip from the slip. You can also add it after the payment.",
    needs: ["The POS is online."],
    parts: [
      {
        heading: "While you take the payment",
        steps: [
          "On the payment screen, choose **Card**, or **Card terminal** if you see it.",
          "Press **Add tip**.",
          "Enter the tip from the card slip and press **Save**.",
          "Press **Paid by card**.",
        ],
      },
      {
        heading: "After the payment",
        steps: [
          "Press **Orders** and open the order.",
          "Press **Edit payments**.",
          "Press **Add tip** beside the card payment. If it has one already, press **Edit tip**.",
          "Enter the tip and press **Save**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "This only records the tip. Charge it on your card terminal.",
          "With a reader connected to the POS, choose **Ask on the reader** under **Tip**, and the guest picks the tip there.",
          "If the tip is more than half of the payment, the POS asks you to check it.",
          "You can't add a tip after a refund.",
          "Cash tips aren't added to an order. If your restaurant tracks them, the POS asks when you clock out.",
        ],
      },
    ],
    words: [
      "gratuity",
      "tip adjust",
      "adjust",
      "receipt",
      "signature",
      "server tip",
      "change tip",
      "tips",
      "service charge",
      "forgot tip",
    ],
    related: [
      "take-card",
      "clock-in-and-out",
      "fix-payment-type",
      "sales-of-the-day",
    ],
  },
  {
    slug: "fix-payment-type",
    title: "How do I fix a payment recorded the wrong way?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Open the order, press **Edit payments**, then **Change payment type**. A manager or owner enters their PIN and picks the right one.",
    needs: ["A manager or owner PIN."],
    parts: [
      {
        steps: [
          "Press **Orders** and open the order.",
          "Press **Edit payments**.",
          "Press **Change payment type** beside the payment.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
          "Choose how the guest really paid, such as **Cash** or **Card**.",
          "Press the button that says **Change to** and the new type.",
        ],
      },
      {
        points: [
          "No money moves. It only corrects the record.",
          "The expected cash in the drawer changes too. A drawer that's already closed stays as it was.",
          "A tip on a card payment is removed.",
          "You can't change a gift card payment, a payment on a connected reader, or a payment that was refunded. Refund it, then take the payment again.",
        ],
      },
    ],
    words: [
      "mistake",
      "correct",
      "error",
      "cash instead of card",
      "card instead of cash",
      "switch tender",
      "wrong tender",
      "adjust",
      "payment method",
    ],
    related: ["refund-an-order", "close-the-drawer", "add-a-tip", "take-card"],
  },
  {
    slug: "give-a-discount",
    title: "How do I give a discount or a free item?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Before the guest pays, press **Discount**. Choose the whole order or one item, how much, and a reason.",
    needs: [
      "The order was taken on the POS and isn't paid.",
      "Staff need a manager or owner to enter their PIN.",
    ],
    parts: [
      {
        steps: [
          "On the order, press **Discount**. On a new order, this also sends it to the kitchen.",
          "Choose **Whole order** or one item.",
          "Choose **Percent** or **Amount**. For one item, you can also choose **New price** or **Free**.",
          "Enter how much, or press one of the common percents.",
          "Choose a reason. For **Other**, type the details.",
          "Press the button that applies it, such as **Comp item** for a free item.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
        ],
      },
      {
        heading: "Change it or take it back",
        steps: [
          "On the order, press **Edit discount**.",
          "Choose a new amount, or press **Remove discount**.",
        ],
      },
      {
        points: [
          "After the payment, refund an amount instead.",
          "The receipt shows the full price and the discount.",
        ],
      },
    ],
    words: [
      "comp",
      "coupon",
      "percent off",
      "price override",
      "staff meal",
      "employee meal",
      "on the house",
      "markdown",
      "promo",
      "deal",
      "discont",
    ],
    related: [
      "refund-an-order",
      "automatic-discounts",
      "use-points-or-promo-code-on-pos",
      "custom-item",
    ],
  },
  {
    slug: "use-points-or-promo-code-on-pos",
    title: "How do I use points or a promo code on the POS?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "On the payment screen, press **Points or coupon**. Type the code and press **Apply**, or press **Use points**.",
    needs: [
      "The order was taken on the POS and isn't paid, and the POS is online.",
      "For points: your loyalty program is on, and the customer on the order has an account.",
    ],
    parts: [
      {
        steps: [
          "For points, add the customer to the order first.",
          "Press **Pay**, then **Points or coupon**. This sends a new order to the kitchen.",
          "For a code, type it in **Coupon code** and press **Apply**.",
          "For points, press **Use points**, or **Use** beside a reward.",
          "Check the new total and press **Done**.",
          "Take the payment.",
        ],
      },
      {
        points: [
          "If a code doesn't work, the POS says why, such as an order that's too small.",
          "To take it back before the guest pays, press **Edit points or coupon**, then **Remove coupon** or **Remove points**.",
        ],
      },
    ],
    words: [
      "redeem",
      "rewards",
      "loyalty",
      "voucher",
      "discount code",
      "member",
      "balance",
      "offer",
      "promotion",
      "free reward",
    ],
    related: [
      "add-customer-to-order",
      "create-a-promo-code",
      "loyalty-program",
      "give-a-discount",
    ],
  },
  {
    slug: "sell-or-check-a-gift-card",
    title: "How do I sell, check or take a gift card?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Order**, then **Gift cards** to sell one or check its balance. To take one as payment, choose **Gift card** when you pay.",
    needs: [
      "An owner turned on **Sell gift cards at the POS** in the admin, under **Gift cards**.",
      "The POS is online.",
    ],
    parts: [
      {
        heading: "Sell a gift card",
        steps: [
          "Press **Order**, then **Gift cards**, then **Sell card**.",
          "Choose or enter the amount, up to $2,000.",
          "Choose **Cash** or **Card**. Charge a card on your own card terminal first.",
          "Press the button that ends with **create card**.",
          "Press **Print slip**, or write the code down. It isn't shown again.",
        ],
      },
      {
        heading: "Check a balance",
        steps: [
          "Press **Order**, then **Gift cards**, then **Check card**.",
          "Type the code from the card and press **Check balance**.",
          "To put more money on it, press **Add value**.",
          "To pay out what's left, press **Refund balance**. This needs a manager or owner PIN.",
        ],
      },
      {
        heading: "Take a gift card as payment",
        steps: [
          "On the order, press **Pay** and choose **Gift card**.",
          "Type the code and press **Check balance**.",
          "Press the **Charge** button, which shows the amount.",
          "If the card had too little on it, press **Charge remaining** and take the rest another way.",
        ],
      },
    ],
    words: [
      "giftcard",
      "voucher",
      "store credit",
      "redeem",
      "reload",
      "top up",
      "certificate",
      "load",
      "prepaid",
      "present",
    ],
    related: [
      "gift-cards-in-admin",
      "split-a-check",
      "take-cash",
      "refund-an-order",
    ],
  },
  {
    slug: "tax-exempt-order",
    title: "How do I take sales tax off for a tax-exempt buyer?",
    topic: "payments",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Before the guest pays, press **Tax exempt** and enter the buyer's name and certificate number. Staff need a manager PIN.",
    needs: [
      "The buyer's tax exemption certificate.",
      "The order was taken on the POS and isn't paid.",
      "Staff need a manager or owner to enter their PIN.",
    ],
    parts: [
      {
        steps: [
          "Under the items on the order, press **Tax exempt**. On a new order, this also sends it to the kitchen.",
          "Enter the **Buyer's name** and the **Certificate number**.",
          "Press **Apply**.",
          "If you see **Manager approval**, a manager or owner checks the certificate and enters their PIN.",
          "Take the payment.",
        ],
      },
      {
        points: [
          "Keep a copy of the certificate. If the buyer isn't exempt, the restaurant owes the tax.",
          "The name and number are on the receipt and the tax report.",
          "To charge the tax again, press **Edit tax exemption**, then **Remove exemption**.",
        ],
      },
    ],
    words: [
      "no tax",
      "nonprofit",
      "school",
      "church",
      "government",
      "resale",
      "remove tax",
      "exemption",
      "without tax",
      "charity",
    ],
    related: [
      "taxes-and-fees",
      "give-a-discount",
      "take-cash",
      "download-reports",
    ],
  },
];
