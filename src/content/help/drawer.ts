import type { HelpArticle } from "./types";

export const DRAWER: HelpArticle[] = [
  {
    slug: "close-the-drawer",
    title: "How do I close the cash drawer at the end of the day?",
    topic: "drawer",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Drawer**, count all the cash, enter the total and press **Close drawer and print report**.",
    needs: [
      "Staff need a manager or owner to enter their PIN.",
      "The POS is online.",
    ],
    parts: [
      {
        steps: [
          "Press **Drawer** at the top.",
          "If you see unpaid orders, press **Orders** and settle them first.",
          "Count all the cash in the drawer, with the starting cash.",
          "Enter the total under **Close drawer**.",
          "Press **Close drawer and print report**.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
          "Check the result. It says whether the count is as expected, short or over.",
          "Press **Done**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Managers and owners see the expected amount before they close. Staff don't.",
          "Each POS has its own drawer. Close each one on its own POS.",
          "If the report didn't print, press **Reprint report** before you press **Done**.",
        ],
      },
      {
        heading: "Counted wrong or closed too early",
        text: "You can open the last drawer again until somebody starts a new one. Staff need a manager or owner PIN.",
        steps: [
          "Press **Drawer**, then **Reopen last drawer**.",
          "Choose a reason and press **Reopen**.",
          "Count again and close it. The first count stays on the report.",
        ],
      },
    ],
    words: [
      "close out",
      "closeout",
      "cash up",
      "recount",
      "z report",
      "balance",
      "reconcile",
      "end of shift",
      "till",
      "over short",
      "reopen",
    ],
    related: [
      "open-the-drawer",
      "cash-in-or-out",
      "sales-of-the-day",
      "fix-payment-type",
    ],
  },
  {
    slug: "open-the-drawer",
    title: "How do I open the cash drawer?",
    topic: "drawer",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "At the start of the day, press **Drawer**, enter the starting cash and press **Open drawer**. Later, use **No sale**.",
    parts: [
      {
        heading: "At the start of the day",
        steps: [
          "Press **Drawer** at the top.",
          "Count the cash in the drawer.",
          "Enter it under **Starting cash**.",
          "Press **Open drawer**.",
        ],
      },
      {
        heading: "Without a sale, such as to make change",
        text: "Staff need a manager or owner PIN for this.",
        steps: [
          "Press **Drawer**, then **No sale**.",
          "Type a reason.",
          "Press **Open drawer**.",
        ],
      },
      {
        points: [
          "You can't take cash until the drawer is open on the POS.",
          "The drawer pops open by itself only if it's plugged into a receipt printer that the POS uses. If it isn't, use its key.",
          "Each POS has its own drawer and its own starting cash.",
        ],
      },
    ],
    words: [
      "float",
      "bank",
      "start of day",
      "opening",
      "kick",
      "pop",
      "till",
      "stuck",
      "morning",
      "begin shift",
      "key",
    ],
    related: [
      "close-the-drawer",
      "take-cash",
      "cash-in-or-out",
      "connect-receipt-printer-to-pos",
    ],
  },
  {
    slug: "cash-in-or-out",
    title: "How do I add cash to the drawer or take it out?",
    topic: "drawer",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Drawer**, then **Pay in** to add cash or **Pay out** to take it out. Enter a reason and the amount.",
    needs: [
      "The drawer is open and the POS is online.",
      "For **Pay out**, staff need a manager or owner to enter their PIN.",
    ],
    parts: [
      {
        steps: [
          "Press **Drawer**.",
          "Press **Pay in** or **Pay out**.",
          'Type a reason, such as "change from the bank" or "ice".',
          "Enter the amount.",
          "Press **Pay in** or **Pay out**.",
        ],
      },
      {
        points: [
          "The drawer's expected cash changes with it, and it's on the closing report.",
          "You can't take out more cash than the drawer should hold.",
          "To give a guest their money back, refund the order. Don't use **Pay out**.",
        ],
      },
    ],
    words: [
      "paid in",
      "paid out",
      "petty cash",
      "cash drop",
      "safe",
      "deposit",
      "withdraw",
      "remove money",
      "supplies",
      "payout",
      "expense",
    ],
    related: [
      "close-the-drawer",
      "open-the-drawer",
      "refund-an-order",
      "sales-of-the-day",
    ],
  },
  {
    slug: "sales-of-the-day",
    title: "How do I see today's sales on the POS?",
    topic: "drawer",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Drawer**, then **Sales summary**. Managers and owners see everyone's sales, and staff see their own.",
    parts: [
      {
        steps: [
          "Press **Drawer** at the top.",
          "Press **Sales summary**.",
          "Choose **Today** or **Yesterday**.",
          "To print it, press **Print**.",
        ],
      },
      {
        points: [
          "It shows sales, payment types, tips and what you sold. Managers also see sales by person.",
          "Orders that were taken offline and not sent yet aren't included.",
          "For older days, a manager can open the reports in the admin.",
        ],
      },
    ],
    words: [
      "revenue",
      "totals",
      "report",
      "x report",
      "z report",
      "daily",
      "how much",
      "earnings",
      "takings",
      "end of day",
      "my tips",
    ],
    related: [
      "daily-sales",
      "close-the-drawer",
      "item-sales-report",
      "add-a-tip",
    ],
  },
];
