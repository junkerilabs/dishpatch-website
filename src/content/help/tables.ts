import type { HelpArticle } from "./types";

export const TABLES: HelpArticle[] = [
  {
    slug: "seat-guests-at-a-table",
    title: "How do I seat guests at a table?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the POS, open **Tables**, tap an open table, choose the number of guests and press **Seat and take order**.",
    needs: [
      "Table service is on. A manager turns it on in the admin under **Settings**, **Floor plan**.",
    ],
    parts: [
      {
        steps: [
          "Open **Tables** and tap a table that's open.",
          "Choose the number of **Guests**. For more than 6, press **More**.",
          "Choose the **Server** if it isn't you. Add a name if the guests gave one.",
          "Press **Seat and take order**, or **Seat only** if they aren't ready.",
        ],
      },
      {
        heading: "Change it later",
        points: [
          "Tap the table, then the number of guests, to change the count or the server.",
          "Press **Move** to take the party to another table.",
          "If they leave without ordering, tap the table and press **Clear table**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The colors under the map show what goes on at each table, such as **Cooking**, **Food ready** or **To clear**.",
          "**Needs attention** lists what to do next, with the most urgent first.",
          "**Mine** shows only the tables you serve. **List** shows the tables in rows.",
        ],
      },
    ],
    words: [
      "dine in",
      "dining room",
      "sit",
      "host",
      "party",
      "covers",
      "floor plan",
      "waiter",
      "server",
    ],
    related: [
      "order-for-a-table",
      "move-or-join-tables",
      "clear-a-table",
      "floor-plan",
    ],
  },
  {
    slug: "order-for-a-table",
    title: "How do I take an order at a table?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the POS, open **Tables**, tap the table, press **Take order** or **Add**, tap the items, then press **Send**.",
    needs: ["Table service is on and the guests are seated."],
    parts: [
      {
        steps: [
          "Open **Tables** and tap the table.",
          "Press **Take order**. If they ordered before, press **Add**.",
          "Choose a **Seat** at the top, or **All** for items the table shares.",
          "Tap the items. Tap one in the order to change its seat, its course or the item itself.",
          "Press **Send**. The button says what goes to the kitchen now, such as **Send 2 starters**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Seats and courses show only if your restaurant uses them.",
          "Items stay **Not sent** until you press **Send**. The kitchen doesn't see them before that.",
          "**Add order note** is for the whole table, such as an allergy.",
          "**New check** starts a second check at the same table.",
          "Press **Check** on the table to print the check. The table then shows **Check printed**.",
        ],
      },
    ],
    words: [
      "dine in",
      "add items",
      "ring in",
      "fire",
      "send to kitchen",
      "waiter",
      "seat",
      "bill",
      "running tab",
      "second round",
    ],
    related: [
      "send-courses",
      "split-a-table-check",
      "seat-guests-at-a-table",
      "add-options-or-note",
    ],
  },
  {
    slug: "pick-a-table-for-here",
    title: "How do I add a table to a For here order?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the **Order** page, choose **For here** and press **Choose a table**. Type the number or tap the table.",
    parts: [
      {
        steps: [
          "Open **Order** and choose **For here**.",
          "Press **Choose a table**. Type the table number, or tap a table in the list.",
          "To see every room, press **See all tables**.",
          "Add the items, then press **Pay** or **Hold**. The kitchen ticket shows the table.",
        ],
      },
      {
        heading: "If the table already has an order",
        points: [
          "**Add to order** puts the new items on that order. Check them, then press **Send**.",
          "**New check** keeps them on a check of their own at the same table.",
          "**Table is clear** shows if the last guests paid. Press it to use the table again.",
        ],
      },
      {
        heading: "Without table service",
        points: [
          "If your restaurant has no tables set up, type the number in **Table number** instead.",
        ],
      },
    ],
    from: { app: "POS", version: "0.6.2" },
    words: [
      "dine in",
      "eat in",
      "table number",
      "counter order",
      "pickup at table",
      "number stand",
      "drop-down",
      "dropdown",
    ],
    related: [
      "take-an-order",
      "order-for-a-table",
      "hold-an-order",
      "floor-plan",
    ],
  },
  {
    slug: "move-or-join-tables",
    title: "How do I move or join tables?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the POS, tap the table and press **Move**. Then tap an open table to move there, or a seated table to join it.",
    needs: ["The POS is online."],
    parts: [
      {
        heading: "Move a party",
        steps: [
          "Open **Tables**, tap the table and press **Move**.",
          "Tap an open table.",
          "Press **Move to table** and its number. The guests, the order and the time move together.",
        ],
      },
      {
        heading: "Join two tables",
        steps: [
          "Tap one of the tables and press **Join**.",
          "Tap the other table.",
          "Choose **One check** or **Keep separate checks**.",
          "Press **Join**.",
        ],
      },
      {
        heading: "Move only some items",
        steps: [
          "Tap the table, press **Move**, then **Move some items**.",
          "Select the items.",
          "Choose **Another table**, **New check** or **Seat**, and where they go.",
          "Press the button that says **Move** and the number of items.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Nothing is sent to the kitchen again.",
          "A check with a payment on it can't be combined with another.",
          "One check for a large party can add a service charge. The POS says so before you join.",
        ],
      },
    ],
    words: [
      "switch table",
      "change table",
      "transfer",
      "combine",
      "merge",
      "push together",
      "big party",
      "wrong table",
      "move dish",
    ],
    related: [
      "seat-guests-at-a-table",
      "split-a-table-check",
      "table-service-charge",
      "clear-a-table",
    ],
  },
  {
    slug: "send-courses",
    title: "How do I send food course by course?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "The first course goes to the kitchen with the order. When the table is ready, tap it on the POS and press **Send** on the next course.",
    needs: [
      "Courses are on. A manager sets them up in the admin under **Settings**, **Floor plan**.",
    ],
    parts: [
      {
        steps: [
          "Take the order. Items go to the course of their category. To change that, choose a **Course** at the top first.",
          "Press **Send**. Later courses stay on the POS as **Not sent**.",
          "When food is out, tap the table and press **Mark served**.",
          "When the guests are ready, press **Send** on the next course, such as **Send 4 mains**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The KDS shows **More to come** and what follows, so the kitchen can plan.",
          "To send one item early, tap it in the order and choose **Send now**. To hold it back, choose **Wait for** its course.",
          "**Send later** keeps all courses back. Items without a course, such as drinks, still go at once.",
          "**Needs attention** reminds you when the next course isn't sent yet.",
        ],
      },
    ],
    words: [
      "fire",
      "fire mains",
      "starters",
      "appetizers",
      "entrees",
      "dessert",
      "hold course",
      "coursing",
      "timing",
    ],
    related: [
      "order-for-a-table",
      "seat-guests-at-a-table",
      "floor-plan",
      "kds-changed-or-canceled-orders",
    ],
  },
  {
    slug: "split-a-table-check",
    title: "How do I split the check at a table?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the POS, tap the table and press **Split**. Choose **By seat**, **Evenly** or **By item**, then take each payment.",
    needs: ["The POS is online."],
    parts: [
      {
        steps: [
          "Open **Tables**, tap the table and press **Split**.",
          "Choose **By seat**, **Evenly** or **By item**.",
          "On a check, press **Take payment** and take the money as usual.",
          "Press **Back to checks** and take the next payment.",
          "When **Left to pay** is $0.00, everything is paid.",
        ],
      },
      {
        heading: "The three ways",
        points: [
          "**By seat**: each guest pays for their own items, plus a part of what the table shared. Press **Add seat** if two guests pay together.",
          "**Evenly**: set the number of **Parts**.",
          "**By item**: choose what this guest pays for. Tax and fees are included.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "By seat works only if items were given a seat when you took the order.",
          "After a payment by item or an even part, split the rest evenly or by item.",
          "Each paid check has its own **Receipt**.",
        ],
      },
    ],
    words: [
      "separate checks",
      "split bill",
      "divide",
      "go dutch",
      "pay separately",
      "per person",
      "half",
      "two cards",
    ],
    related: [
      "split-a-check",
      "order-for-a-table",
      "take-cash",
      "clear-a-table",
    ],
  },
  {
    slug: "table-service-charge",
    title: "How do I add or remove a service charge?",
    topic: "tables",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Tap the table on the POS. Under the items, press **Remove service charge**, or the line that adds it.",
    needs: [
      "A service charge is set up in the admin under **Settings**, **Floor plan**.",
      "Nothing is paid on the check yet, and the POS is online.",
    ],
    parts: [
      {
        steps: [
          "Open **Tables** and tap the table.",
          "Press **Remove service charge**. If there's none, press the line that says **Add** and the percent.",
          "If it asks for approval, a manager or an owner enters their PIN.",
          "Check the new total before you print the check.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Large parties can get the charge by itself, from the number of guests your restaurant chose.",
          "Staff need a manager's PIN to remove a charge that was added by itself.",
          "The charge follows the guest count. Check that the count is right first.",
        ],
      },
    ],
    words: [
      "gratuity",
      "auto gratuity",
      "autograt",
      "large party",
      "18%",
      "20%",
      "automatic tip",
      "take off",
      "fee",
    ],
    related: [
      "seat-guests-at-a-table",
      "add-a-tip",
      "taxes-and-fees",
      "floor-plan",
    ],
  },
  {
    slug: "clear-a-table",
    title: "How do I clear a table?",
    topic: "tables",
    readers: ["staff"],
    place: "POS",
    answer:
      "When the guests paid and left, tap the table on the POS and press **Table is clear**. It's open again.",
    needs: ["The POS is online."],
    parts: [
      {
        steps: [
          "Open **Tables**. A paid table shows **To clear**.",
          "Tap the table and press **Table is clear**, or press **Cleared** beside it under **Needs attention**.",
        ],
      },
      {
        heading: "If the button isn't there",
        points: [
          "Something isn't paid yet. Press **Pay**, or **Split** if only a part was paid.",
          "Food isn't marked as served. Press **Mark served**.",
          "A course is still **Not sent**. Press **Send** on it.",
          "The guests left without ordering. Press **Clear table** instead.",
        ],
      },
    ],
    words: [
      "close table",
      "free table",
      "reset table",
      "bus",
      "turn table",
      "stuck",
      "occupied",
      "empty table",
      "available",
    ],
    related: [
      "seat-guests-at-a-table",
      "split-a-table-check",
      "move-or-join-tables",
      "cancel-an-order",
    ],
  },
];
