import type { HelpArticle } from "./types";

export const PRINTERS: HelpArticle[] = [
  {
    slug: "add-a-kitchen-printer",
    title: "How do I add a kitchen printer?",
    topic: "printers",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Printers**, press **Add printer**, and follow the five steps. {name} support gives you the connection details.",
    needs: [
      "You're a manager or an owner.",
      "A network printer that works with {name}. Contact {name} support before you buy one.",
      "A network cable and power at the place where the printer stands.",
    ],
    parts: [
      {
        heading: "1. Plug in",
        steps: [
          "Load paper and close the cover. Plug in power and the network cable, and turn the printer on.",
          "Print a self-test page. On most printers, turn it off, then hold the feed button while you turn it on.",
          "Find the **CPU ID** on that page.",
        ],
      },
      {
        heading: "2. Name",
        steps: [
          "In the admin, open **Settings**, **Printers**, press **Add printer**, then **Next**.",
          "Type the **CPU ID** and a **Name**, such as Kitchen.",
          "Under **Prints**, choose **Order tickets**. Choose **Receipts** for a printer at the counter.",
          "Press **Add printer**.",
        ],
      },
      {
        heading: "3. Connect",
        text: "Contact {name} support for the printer's connection details.",
        steps: [
          "Press **Copy CPU ID** and send the CPU ID to {name} support.",
          "Enter the details from support in the printer's own setup tool, then restart the printer.",
          "Wait about a minute. The printer prints an **8-digit code**.",
        ],
      },
      {
        heading: "4. Enter code",
        steps: [
          "Press **Enter code**.",
          "Type the 8 digits under **Printer code** and press **Continue**.",
        ],
      },
      {
        heading: "5. Print test",
        steps: [
          "Press **Print test**. A test page comes out of the printer.",
          "Press **Done**. In the list, the printer changes to **Online**.",
        ],
      },
      {
        heading: "If you get stuck",
        points: [
          "The code works for 15 minutes. Press **Print new code** to get another one. The old one stops working.",
          "No code comes out: press **Reprint code**. If nothing prints, the printer isn't connected.",
          "You closed the page too early: press **Finish setting up** beside the printer.",
          "**That’s the printer’s name. Enter the CPU ID from the self-test page.** means you typed the wrong line from the page.",
        ],
      },
    ],
    words: [
      "ticket printer",
      "chit printer",
      "thermal printer",
      "network printer",
      "epson",
      "star",
      "cpu id",
      "claim code",
      "printer setup",
      "connect printer",
      "kitchen tickets",
    ],
    related: [
      "print-settings",
      "printer-does-not-print",
      "connect-receipt-printer-to-pos",
      "set-up-stations",
    ],
  },
  {
    slug: "print-settings",
    title: "How do I choose what prints, and when?",
    topic: "printers",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Printers**, and scroll below the printers. Choose when orders print and how many copies, then press **Save**.",
    needs: [
      "You're a manager or an owner.",
      "A printer that is set up under **Printers**.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**, then **Printers**.",
          "Under **Automatically print new orders**, choose **When an order is placed**, **When an order is accepted** or **Off**.",
          "Under **Copies per order**, choose how many **Order tickets** and **Receipts** print, from 0 to 5.",
          "Turn on **Large font size for items** if the kitchen can't read the tickets from a distance.",
          "Under **Receipts**, add a header or footer, and select what to hide.",
          "Press **Save**. You see **Saved.**",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If your orders are auto-accepted, **When an order is placed** and **When an order is accepted** print at the same time.",
          "With **Off**, staff print each ticket from the order.",
          "Order tickets go to printers that print **Order tickets**, and receipts to printers that print **Receipts**. If you have only one printer, it prints both.",
          "Choose 0 **Receipts** to stop a guest receipt from printing with every order. Staff can still print one from the order.",
          "**Footer text (optional)** replaces the thank-you line.",
        ],
      },
    ],
    words: [
      "auto print",
      "automatic printing",
      "two copies",
      "double tickets",
      "ticket prints twice",
      "bigger text",
      "font",
      "receipt footer",
      "logo on receipt",
      "stop printing",
      "duplicate",
    ],
    related: [
      "add-a-kitchen-printer",
      "print-receipt-automatically",
      "printer-does-not-print",
      "auto-accept-orders",
    ],
  },
];
