import type { HelpArticle } from "./types";

export const MONEY: HelpArticle[] = [
  {
    slug: "daily-sales",
    title: "How do I see today's sales?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open the admin. The **Dashboard** shows today's sales, orders and average order as they come in.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        steps: [
          "In the admin, open **Dashboard**. It starts on **Today**.",
          "Look at **Sales**, **Orders** and **Average order**.",
          "Press **7 days** or **30 days** for a longer time.",
          "More than one location? Press the restaurant's name in the side menu and choose one, or **All locations**.",
        ],
      },
      {
        heading: "An earlier day",
        steps: [
          "Open **Reports** and press **Custom**.",
          "Set the same day as **Start date** and **End date**.",
          "Press **Apply**.",
        ],
      },
      {
        heading: "What the numbers mean",
        points: [
          "**Sales** has tax, tips and fees in it, and refunds are not taken off.",
          "In **Reports**, **Food and drink** is the amount after discounts, without tax, tips and fees.",
          "Canceled orders and unpaid online card orders don't count.",
          "An order counts on the day it was placed, even when it's for a later day.",
          "Today is compared with the same day last week, up to the same time.",
        ],
      },
      {
        heading: "How each order was paid",
        text: "In **Reports**, **Payment methods** has the total for cash, cards, gift cards and the delivery apps. **POS payments** has what the POS took, to check against the card machine and the drawer.",
      },
    ],
    words: [
      "revenue",
      "income",
      "z report",
      "how much did we make",
      "takings",
      "end of day",
      "totals",
      "turnover",
      "earnings",
    ],
    related: [
      "sales-of-the-day",
      "item-sales-report",
      "download-reports",
      "payouts",
    ],
  },
  {
    slug: "item-sales-report",
    title: "How do I see my best-selling items?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Reports** and choose a period. **Item sales** lists your top 10 items, by quantity or by sales.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        steps: [
          "In the admin, open **Reports**.",
          "Choose **7 days**, **30 days** or **90 days**. For other dates, press **Custom**.",
          "Go to **Item sales**.",
          "Press **By quantity** for what sells most often, or **By sales** for what brings in most money.",
        ],
      },
      {
        heading: "Also on this page",
        points: [
          "**Busy hours** shows when most orders come in, by day and hour. Use it to plan shifts.",
          "**Order types** compares pickup, delivery and for here.",
          "**Sales by channel** compares the website, the POS, DoorDash and Grubhub.",
          "**Discounts by team member** shows who gave discounts, and how much.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Only the top 10 show. The downloaded file has the same 10.",
          "A card that has nothing to show is left out.",
          "With more than one location, choose one in the side menu, or **All locations**.",
        ],
      },
    ],
    words: [
      "top items",
      "popular dishes",
      "product mix",
      "pmix",
      "what sells",
      "bestseller",
      "menu report",
      "rush hour",
    ],
    related: ["daily-sales", "download-reports", "hourly-pay-and-labor-cost"],
  },
  {
    slug: "payouts",
    title: "When does card money reach my bank?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Payments**. **Next payout** shows the amount and the day it reaches your bank. Stripe sends the money.",
    needs: ["You are an owner.", "Card payments are set up with Stripe."],
    parts: [
      {
        steps: [
          "In the admin, open **Payments**.",
          "More than one location? Press the restaurant's name in the side menu and choose one. Each has its own payouts.",
          "Look at **Next payout** and **Pending**.",
          "Under **Payouts**, press a date to see every order in that payout.",
        ],
      },
      {
        heading: "Why it's less than your card sales",
        points: [
          "Card processing fees, refunds and disputes come off first. The payout's page lists each one.",
          "Cash, and cards charged on your own card machine, aren't in it.",
        ],
      },
      {
        heading: "What the status means",
        points: [
          "**Scheduled** or **In transit**: it's on its way.",
          "**Paid**: Stripe has sent it to your bank.",
          "**Failed**: your bank refused it. Press **Check bank account in Stripe** and correct the account.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The first payout comes a few days after your first card payment.",
          "**Payouts paused** or **Needs attention** at the top means Stripe needs details from you. The page lists them.",
          "To change your bank account, press **Open Stripe**.",
        ],
      },
    ],
    words: [
      "deposit",
      "bank transfer",
      "missing money",
      "settlement",
      "when do i get paid",
      "processing fee",
      "payout failed",
    ],
    related: ["connect-card-payments", "disputes", "daily-sales"],
  },
  {
    slug: "disputes",
    title: "What do I do when a guest disputes a card payment?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open the order in the admin and press **Respond in Stripe** before the **Respond by** date. Send proof of the order.",
    needs: [
      "You are an owner or a manager. You need the Stripe sign-in to respond.",
    ],
    parts: [
      {
        heading: "Respond to a dispute",
        steps: [
          "Open the email about the dispute. It goes to every owner.",
          "In the admin, open **Orders**, press **Past** and find the order. Choose **All dates** if it's older.",
          "Read **Dispute** at the top of the order. It says why, how much and by when.",
          "Press **Respond in Stripe**.",
          "Send the receipt, and proof that the order was picked up or delivered.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If nobody responds in time, the guest's bank usually decides for the guest.",
          "The bank takes the money back while it decides. If you win, you get it back.",
          "Don't refund a disputed order as well. The guest could get the money twice.",
          "**Won**, **Lost** or **Under review** on the order shows how it stands.",
        ],
      },
      {
        heading: "Fewer disputes",
        points: [
          "Answer guests who complain the same day, and refund when you were wrong.",
          "Ask for the name or order number at pickup.",
        ],
      },
    ],
    words: [
      "chargeback",
      "charge back",
      "fraud",
      "bank claim",
      "guest says not charged",
      "stolen card",
      "disputed",
      "contested payment",
    ],
    related: ["payouts", "refund-an-order", "take-orders-in-admin"],
  },
  {
    slug: "download-reports",
    title: "How do I download reports for my accountant?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Reports**, choose the dates and press **Export CSV**. The file opens in Excel or Google Sheets.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        steps: [
          "In the admin, open **Reports**.",
          "For a whole month, press **Custom**, set **Start date** and **End date**, and press **Apply**.",
          "Press **Export CSV**. The file is in your downloads.",
        ],
      },
      {
        heading: "What's in the file",
        points: [
          "Sales, food and drink, sales tax, tips, refunds and number of orders.",
          "Sales for each day, order type, channel and payment method.",
          "Tax-exempt orders with the buyer and the certificate number.",
        ],
      },
      {
        heading: "For sales tax",
        points: [
          "**Sales tax** is before refunds.",
          "If you sell on DoorDash, Grubhub or Uber Eats, the report says how much of the tax is on those orders. In most states, they pay it.",
          "Your accountant can tell you what to file.",
        ],
      },
      {
        heading: "Other files",
        points: [
          "Hours and pay: **Time sheets**.",
          "Guests: **Customers**, owners only.",
          "Payouts and card fees: your Stripe account, with **Open Stripe** under **Payments**.",
        ],
      },
      {
        heading: "Good to know",
        points: ["One report can cover up to 366 days."],
      },
    ],
    words: [
      "spreadsheet",
      "bookkeeping",
      "quickbooks",
      "tax report",
      "print report",
      "monthly report",
      "export sales",
    ],
    related: [
      "daily-sales",
      "download-hours",
      "taxes-and-fees",
      "item-sales-report",
    ],
  },
];
