import type { HelpArticle } from "./types";

export const DEVICES: HelpArticle[] = [
  {
    slug: "set-up-stations",
    title: "How do I set up kitchen stations?",
    topic: "devices",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Stations**, press **Add station**, then **Choose items** to say what each station makes.",
    needs: ["You're a manager or an owner.", "Your menu has items."],
    parts: [
      {
        heading: "Add a station",
        steps: [
          "In the admin, open **Settings**, then **Stations**.",
          "Press **Add station**.",
          "Type a **Name**, such as Grill or Drinks, and pick a **Color**.",
          "Press **Add station**.",
        ],
      },
      {
        heading: "Choose what it makes",
        steps: [
          "Press **Choose items** beside the station.",
          "Select whole categories, or single items inside a category.",
          "Press **Save**.",
          "Look at **Items without a station** and choose a station for what's left.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "An item belongs to one station. If you select it somewhere else, it moves there.",
          "Items without a station show only on Expo, which always shows full orders.",
          "On each KDS, staff choose which station it shows.",
          "**Early start for slow items (minutes)** shows scheduled orders with slow items at that station sooner.",
        ],
      },
      {
        heading: "Other kitchen settings on this page",
        points: [
          "**Mark orders ready from the kitchen**: completing an order on Expo tells the guest it's ready.",
          "**Ticket timers**: after how many minutes a ticket turns yellow, then red.",
          "**Comment colors**: shows words such as “Spicy” in a color on kitchen tickets. Allergies are always yellow.",
        ],
      },
    ],
    words: [
      "prep station",
      "grill",
      "bar",
      "expeditor",
      "line",
      "route items",
      "routing",
      "fryer",
      "ticket timer",
      "late orders",
      "kitchen display",
    ],
    related: [
      "kds-stations-and-expo",
      "spice-and-kitchen-marks",
      "pair-pos-or-kds",
      "kds-screen-settings",
    ],
  },
  {
    slug: "floor-plan",
    title: "How do I set up tables and a floor plan?",
    topic: "devices",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Floor plan**. Add a room, add tables, press **Save layout**, and turn on **Table service**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Draw the room",
        steps: [
          "In the admin, open **Settings**, then **Floor plan**.",
          "Press **Add room**, type a name such as Dining room, and press **Add room**. It starts with one table.",
          "Beside **Add table**, press **Square**, **Round** or **Long** for each table you need.",
          "Select a table to change its **Name**, **Seats** or **Shape**. Drag it where it stands.",
          "Press **Save layout**.",
          "At the top, turn on **Table service**. The POS now shows your tables.",
        ],
      },
      {
        heading: "Choose how staff serve",
        points: [
          "**Ask for guest count**: the POS asks how many guests there are when a table is opened.",
          "**Order by seat**: lets staff split the check by seat.",
          "**Courses**: press **Edit courses** to name them and choose which categories belong to each. The first course goes to the kitchen with the order.",
          "**Service charge**: a percentage that staff add, or that's added for parties of a size you choose.",
          "**Yellow timer** and **Red timer**: after how many minutes a table's time stands out.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Made a mistake? Press **Undo** before you save.",
          "You can't remove a table or room while guests are seated there.",
          "**Copy** adds another table like the selected one.",
          "Many states tax a service charge you add automatically. Check with your accountant.",
        ],
      },
    ],
    words: [
      "table map",
      "seating chart",
      "patio",
      "dining room",
      "section",
      "booth",
      "dine in",
      "table numbers",
      "autograt",
      "large party",
    ],
    related: [
      "seat-guests-at-a-table",
      "order-for-a-table",
      "send-courses",
      "move-or-join-tables",
    ],
  },
];
