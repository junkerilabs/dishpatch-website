import type { HelpArticle } from "./types";

export const KDS: HelpArticle[] = [
  {
    slug: "kds-bump-and-recall",
    title: "How do I bump or recall a ticket on the KDS?",
    topic: "kds",
    readers: ["staff"],
    place: "KDS",
    answer:
      "Tap the check mark at the top of the ticket to bump it. Tap **Recall** at the top of the screen to bring the last one back.",
    needs: ["The KDS is online."],
    parts: [
      {
        heading: "Bump a ticket",
        steps: [
          "Tap each item when it's done. It gets crossed out. Tap again to undo.",
          "Tap the check mark at the top right of the ticket. With some screen settings it's a **Bump** button at the bottom.",
          "On Expo, if it says a station is not done, tap again only if the food is ready.",
        ],
      },
      {
        heading: "Bring a ticket back",
        steps: [
          "Tap **Recall** to bring back the ticket you bumped last.",
          "For an older one, tap the clock button beside **Recall**. It lists the last 2 hours.",
          "Tap **Recall** on the ticket you want.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "You don't have to tap every item. Bumping finishes all items on your station.",
          "A bump on a station clears only that station's part. Expo still shows the order.",
          "A bump on Expo clears the order from every KDS. In most kitchens it also marks the order as ready, and the guest may be told.",
          "With the **Big tickets** layout, **Recall last** and **Recall…** are at the bottom.",
        ],
      },
    ],
    words: [
      "done",
      "complete",
      "finish order",
      "clear",
      "undo",
      "bring back",
      "unbump",
      "cross off",
      "strike",
      "mistake",
      "bump bar",
    ],
    related: [
      "kds-stations-and-expo",
      "kds-put-first-or-print",
      "kds-screen-settings",
      "mark-order-ready",
    ],
  },
  {
    slug: "kds-ticket-colors",
    title: "What do the colors on a KDS ticket mean?",
    topic: "kds",
    readers: ["staff"],
    place: "KDS",
    answer:
      "The bar at the top shows how long the order has waited: green is on time, yellow is getting late, red is late.",
    parts: [
      {
        heading: "The bar at the top",
        points: [
          "**Green**: on time.",
          "**Yellow**: getting late. That's after 10 minutes, unless your restaurant chose another time.",
          "**Red**: late. That's after 20 minutes, unless your restaurant chose another time.",
          "**Blue**: a future order. It isn't time to start it yet.",
          "**Gray**: the order was canceled. Don't make it.",
        ],
      },
      {
        heading: "On the ticket",
        points: [
          "A yellow box is an allergy. Read it before you start.",
          "**Cook first**: somebody put this order before the others.",
          "**Order changed**, **Added**, **Was 2** and **Removed** show what staff changed.",
          "A flame and an orange edge mean that the item takes longer. Start it first.",
          "**Promise** is the time the guest was told.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "A manager sets the yellow and red times, and the colors of words such as Spicy, in the admin under **Settings**, **Stations**.",
        ],
      },
    ],
    words: [
      "timer",
      "allergy",
      "allergies",
      "overdue",
      "meaning",
      "legend",
      "flame",
      "orange",
      "minutes",
    ],
    related: [
      "kds-bump-and-recall",
      "kds-changed-or-canceled-orders",
      "kds-future-orders",
      "set-up-stations",
    ],
  },
  {
    slug: "kds-stations-and-expo",
    title: "How do I change which orders a KDS shows?",
    topic: "kds",
    readers: ["staff", "manager"],
    place: "KDS",
    answer:
      "On the KDS, tap the gear at the top right. Under **Stations**, tap one or more stations, or **Expo** for every order.",
    needs: [
      "The KDS is online.",
      "Stations are set up in the admin. Without them, every KDS shows all orders.",
    ],
    parts: [
      {
        steps: [
          "Tap the gear at the top right of the KDS.",
          "Under **Stations**, tap the stations this KDS should show. Tap again to remove one.",
          "Tap **Expo** to show every order whole.",
          "Close the settings. The change is saved.",
        ],
      },
      {
        heading: "Station or Expo",
        points: [
          "A station shows only the items that it makes. When it bumps a ticket, its part is done.",
          "Expo shows full orders and which stations are done. That's the screen for whoever packs or checks the food.",
          "On Expo, tap a station at the top to look at that station only. Tap **Expo** to go back.",
          "An item without a station shows only on Expo.",
          "A bump on Expo finishes the order for the whole kitchen. If a station isn't done yet, the KDS asks you to tap again.",
        ],
      },
    ],
    words: [
      "expeditor",
      "expediter",
      "expedite",
      "grill",
      "fryer",
      "bar",
      "prep station",
      "line",
      "switch station",
      "wrong screen",
    ],
    related: [
      "set-up-stations",
      "kds-bump-and-recall",
      "no-orders-on-kds",
      "kds-screen-settings",
    ],
  },
  {
    slug: "kds-screen-settings",
    title: "How do I change the text size, sound or layout on a KDS?",
    topic: "kds",
    readers: ["staff", "manager"],
    place: "KDS",
    answer:
      "Tap the gear at the top right of the KDS. Each change shows right away and counts for that KDS only.",
    parts: [
      {
        steps: [
          "Tap the gear at the top right.",
          "Change what you need.",
          "Close the settings. There's nothing to save.",
        ],
      },
      {
        heading: "What you can change",
        points: [
          "**Text size**: from **Normal** to **Biggest**.",
          "**New order sound**: **Off**, **Normal** or **Loud**. It plays when you choose it. The device's own volume counts too.",
          "**Layout**: **Classic** fits more tickets. **Big tickets** is easier to read from far away.",
          "**Done button**: a **Check** mark at the top of the ticket, or a **Bump** button at the bottom. Classic layout only.",
          "**Completed items**: **Cross out** or **Hide**.",
          "**Item count**: shows how many of each item are open.",
          "**Columns**, **Clock** and **Appearance** (light or dark).",
        ],
      },
      {
        heading: "Set in the admin",
        points: [
          "The times when tickets turn yellow and red, and the stations themselves.",
        ],
      },
    ],
    words: [
      "font",
      "bigger",
      "too small",
      "volume",
      "loud",
      "ring",
      "no sound",
      "beep",
      "dark mode",
      "bump button",
      "display",
    ],
    related: [
      "kds-stations-and-expo",
      "kds-bump-and-recall",
      "set-up-stations",
      "open-app-at-start",
    ],
  },
  {
    slug: "kds-future-orders",
    title: "Where are orders for later on the KDS?",
    topic: "kds",
    readers: ["staff"],
    place: "KDS",
    answer:
      "Tap **Future** at the top of the KDS. Orders for later move to the other tickets by themselves when it's time to start.",
    parts: [
      {
        steps: [
          "Tap **Future** at the top. The number beside it says how many there are.",
          "Look at the tickets. Each one shows the time it's for and when to start.",
          "Tap **Future** again to see the orders to make now.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "On Expo, future orders also show behind the current ones, gray and marked **Future order**. A station shows them only when you tap **Future**.",
          "The KDS rings when it's time to start one.",
          "If a new order comes in while you look at future orders, the KDS goes back to all orders.",
          "You can finish items early. Expo can bump a whole order from 4 hours before its start time.",
          "With the **Big tickets** layout, **Future orders** is at the bottom.",
        ],
      },
    ],
    words: [
      "scheduled",
      "preorder",
      "pre-order",
      "tomorrow",
      "catering",
      "advance",
      "upcoming",
      "gray ticket",
      "grey",
      "pickup time",
    ],
    related: [
      "order-for-later",
      "change-pickup-time",
      "prep-time-and-scheduling",
      "no-orders-on-kds",
    ],
  },
  {
    slug: "kds-put-first-or-print",
    title: "How do I move a ticket up or print it on the KDS?",
    topic: "kds",
    readers: ["staff"],
    place: "KDS",
    answer:
      "Tap the top of the ticket, then press **Cook first** or **Print ticket** at the bottom of the screen.",
    needs: [
      "The KDS is online.",
      "To print, a kitchen printer is set up in the admin.",
    ],
    parts: [
      {
        steps: [
          "Tap the colored bar at the top of the ticket, but not the check mark. A ring shows that it's chosen.",
          "Press **Cook first** to put it before all others. Press it again to put it back.",
          "Press **Earlier** or **Later** to move it one place.",
          "Press **Print ticket** to print it on the kitchen printer.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "You can also drag a ticket. Hold its top bar with a finger, then move it. With a mouse, drag right away.",
          "Every KDS at the location follows the new order of tickets.",
          "On Expo the whole ticket prints. On a station, only that station's items print.",
          "A future order can't go first.",
        ],
      },
    ],
    words: [
      "rush",
      "priority",
      "vip",
      "urgent",
      "drag",
      "reorder",
      "sort",
      "paper ticket",
      "chit",
      "on the fly",
    ],
    related: [
      "kds-bump-and-recall",
      "kds-bump-bar",
      "add-a-kitchen-printer",
      "printer-does-not-print",
    ],
  },
  {
    slug: "kds-changed-or-canceled-orders",
    title: "What happens on the KDS when an order changes?",
    topic: "kds",
    readers: ["staff"],
    place: "KDS",
    answer:
      "The KDS rings again and the ticket says **Order changed**. New items are marked, and removed items are crossed out.",
    parts: [
      {
        heading: "A changed order",
        points: [
          "**Added**: a new item. Make it.",
          "**Was 2**: the number changed from 2.",
          "**Changed**: another option or note. Read the item again.",
          "**Removed**: don't make it.",
          "Items that were already done stay done. If more of one is needed, it's open again.",
          "If the ticket was bumped already, it comes back with what's new.",
          "A station hears only about changes to its own items.",
        ],
      },
      {
        heading: "A canceled order",
        points: [
          "The ticket turns gray, says **Canceled** and shows the time. Stop making it.",
          "Tap the check mark to clear it from the screen.",
        ],
      },
      {
        heading: "The next course of a table",
        points: [
          "When staff send the next course, the ticket rings again and says what was sent, such as **Mains sent**.",
          "**More to come** at the bottom shows what follows later.",
        ],
      },
    ],
    words: [
      "cancelled",
      "void",
      "modified",
      "updated",
      "edited",
      "strikethrough",
      "rang again",
      "twice",
    ],
    related: [
      "edit-an-order",
      "cancel-an-order",
      "send-courses",
      "kds-ticket-colors",
    ],
  },
  {
    slug: "kds-bump-bar",
    title: "Can I use a bump bar or keyboard with the KDS?",
    topic: "kds",
    readers: ["staff", "manager"],
    place: "KDS",
    answer:
      "Yes. Connect it to the KDS device as a keyboard. The arrow keys choose a ticket and Enter bumps it.",
    parts: [
      {
        heading: "The keys",
        points: [
          "**Arrows**, or **N** and **P**: next or previous ticket.",
          "**Enter**, **Space** or **B**: bump the ticket.",
          "**1** to **9**: mark that item done, or not done.",
          "**Shift** and **R**: bring back the last ticket.",
          "**R**: open the list of bumped tickets.",
          "**F**: cook the ticket first. **T**: print it.",
          "**Shift** and an arrow: move the ticket one place.",
          "**L**: show future orders, or all orders again.",
          "**Esc**: close or let go of the ticket.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If the bump bar sends other keys, set these keys in the bump bar itself.",
          "Holding a key down bumps one ticket, not all of them.",
        ],
      },
    ],
    words: [
      "shortcuts",
      "hotkeys",
      "bumpbar",
      "logic controls",
      "keypad",
      "buttons",
      "no touch screen",
      "gloves",
      "usb",
    ],
    related: [
      "kds-bump-and-recall",
      "kds-put-first-or-print",
      "kds-screen-settings",
    ],
  },
];
