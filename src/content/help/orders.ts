import type { HelpArticle } from "./types";

export const ORDERS: HelpArticle[] = [
  {
    slug: "take-an-order",
    title: "How do I take an order on the POS?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Order**, choose **For here** or **To go**, press the items, then press **Pay**. To take payment later, press **Hold**.",
    parts: [
      {
        steps: [
          "Press **Order** at the top.",
          "Choose **For here** or **To go**.",
          "Press a category, then an item. To find an item by name, type it in **Search menu**.",
          "If the item has modifiers, choose them and press **Add to order**.",
          "Type the guest's name in **Name for the order**, so you can call it out.",
          "Press **Pay** and take the payment.",
        ],
      },
      {
        heading: "Pay later",
        steps: [
          "Press **Hold** in place of **Pay**.",
          "Enter a name. For an order **For here**, a table is enough.",
          "Press **Hold order**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The kitchen gets the order when you take the payment or press **Hold order**. **Split check**, **Tax exempt** and a discount also send it.",
          "To change an item, press it in the order. To remove it, press the X beside it.",
          "**Clear order** removes everything and starts over.",
          "If you see **Possible duplicate order**, the order may have come in already. If it's the same one, press **Don't send**.",
        ],
      },
    ],
    words: [
      "ring up",
      "punch in",
      "enter",
      "register",
      "till",
      "new ticket",
      "counter",
      "takeout",
      "dine in",
      "send to kitchen",
      "waiter",
    ],
    related: [
      "add-options-or-note",
      "take-cash",
      "take-card",
      "order-for-a-table",
    ],
  },
  {
    slug: "find-an-order",
    title: "How do I find an order?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders** and type the order number, name or phone number in the search box. It finds old orders too.",
    parts: [
      {
        steps: [
          "Press **Orders** at the top.",
          "Type at least 3 characters in the **Number, name or phone** box.",
          "Press the order to open it. You see its items, its payments and when each thing happened.",
        ],
      },
      {
        heading: "What each tab shows",
        points: [
          "**New online**: website orders that nobody has accepted yet.",
          "**Active**: every order that isn't finished.",
          "**Held**: orders taken on the POS that aren't paid yet.",
          "**Recent**: orders that were picked up, delivered, served or canceled. For more, press **Show older orders**.",
          "**On this POS**: orders taken while the POS was offline. The tab shows only when there are some.",
        ],
      },
    ],
    words: [
      "where is",
      "look up",
      "past",
      "history",
      "previous",
      "lost",
      "yesterday",
      "ticket",
      "check",
      "lookup",
    ],
    related: [
      "edit-an-order",
      "refund-an-order",
      "reprint-or-email-receipt",
      "cancel-an-order",
    ],
  },
  {
    slug: "cancel-an-order",
    title: "How do I cancel an order?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open the order and press **Cancel order**. The POS may ask for a manager or owner PIN.",
    needs: [
      "For orders taken on the POS or paid online, staff need a manager or owner to enter their PIN.",
    ],
    parts: [
      {
        heading: "Not paid yet, or paid online",
        steps: [
          "Press **Orders** and open the order.",
          "Press **Cancel order**.",
          "Choose a reason. For **Other**, type the details.",
          "Press **Cancel order**.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
        ],
      },
      {
        heading: "Paid at the POS",
        text: "The money goes back first, then the order is canceled.",
        steps: [
          "Press **Orders**, open the order and press **Cancel order**.",
          "If there's more than one payment, press **Refund** beside each one.",
          "Choose a reason and press the button with the amount.",
          "Press **Continue to cancel**.",
          "Choose a reason and press **Cancel order**.",
        ],
      },
      {
        points: [
          "An order paid online by card is refunded in full to the guest's card.",
          "The KDS shows that the order is canceled.",
          "A canceled order can't be opened again. Take it again as a new order.",
          "An order that was picked up, served or delivered has no **Cancel order** button. Refund it instead.",
        ],
      },
    ],
    words: [
      "void",
      "delete",
      "remove",
      "cancle",
      "cancelled",
      "no show",
      "decline",
      "reject",
      "stop",
      "mistake",
    ],
    related: [
      "refund-an-order",
      "edit-an-order",
      "kds-changed-or-canceled-orders",
      "find-an-order",
    ],
  },
  {
    slug: "add-options-or-note",
    title: "How do I add modifiers or a note to an item?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press the item in the order. Choose modifiers, leave something out, or type a **Kitchen note**, then press **Save**.",
    parts: [
      {
        steps: [
          "Press the item in the order. An item with modifiers also opens when you add it.",
          "Choose the modifiers. A required choice is marked in red until you pick one.",
          "Under **Leave out**, press what the kitchen should leave off. For something else, press **Other…**.",
          "Type anything more in **Kitchen note**.",
          "Press **Save**, or **Add to order** for a new item.",
        ],
      },
      {
        heading: "A note for the whole order",
        steps: [
          "Under the items, press **Add order note**.",
          "Type the note, such as an allergy, and press **Save**.",
        ],
      },
      {
        points: [
          "Leaving something out doesn't change the price. Modifiers can.",
          "If only one of two is different, change the first one and press **Save**. Then add the item again.",
        ],
      },
    ],
    words: [
      "options",
      "extra",
      "without",
      "no onion",
      "customize",
      "spice level",
      "special request",
      "instructions",
      "comment",
      "toppings",
      "allergies",
    ],
    related: [
      "take-an-order",
      "custom-item",
      "edit-an-order",
      "create-modifiers",
    ],
  },
  {
    slug: "custom-item",
    title: "How do I sell something that isn't on the menu?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Custom item** beside the menu search, enter a name and a price, and press **Add to order**.",
    parts: [
      {
        steps: [
          "Press **Order**, then **Custom item**.",
          "Enter a **Name** and the **Price each**.",
          "Set how many.",
          "If the kitchen has to know something, type it in **Kitchen note**.",
          "Press **Add to order**.",
        ],
      },
      {
        points: [
          "It's for this order only. To sell it often, add it to the menu in the admin.",
          "The price can be from $0.01 to $9,999.99.",
        ],
      },
    ],
    words: [
      "open item",
      "misc",
      "miscellaneous",
      "off menu",
      "special",
      "type price",
      "open price",
      "manual",
      "unlisted",
      "custom amount",
    ],
    related: [
      "add-a-menu-item",
      "add-options-or-note",
      "give-a-discount",
      "take-an-order",
    ],
  },
  {
    slug: "order-for-later",
    title: "How do I take an order for a later time or day?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Choose **To go**, press **Pickup: ASAP**, then **Later**, and pick a day and time. The kitchen gets the order in time.",
    needs: [
      "**Allow order scheduling** is on in the admin, under **Settings**, **Locations**.",
      "The POS is online.",
    ],
    parts: [
      {
        steps: [
          "Press **Order** and choose **To go** or **Delivery**.",
          "Add the items.",
          "Press **Pickup: ASAP**. For a delivery it says **Delivery: ASAP**.",
          "Enter the name and, if you can, a phone number.",
          "Press **Later**, then pick a day and a time.",
          "Press **Done**.",
          "Press **Pay** to take payment now, or **Hold** to take it at pickup.",
        ],
      },
      {
        points: [
          "If you see **No times available on this day.**, you're closed then or the time is too soon. Pick another day.",
          "Orders for another day are at the end of the list under **Orders**, **Active**.",
        ],
      },
    ],
    words: [
      "future",
      "schedule",
      "preorder",
      "pre-order",
      "advance",
      "ahead",
      "tomorrow",
      "pickup time",
      "catering",
      "scheduled",
    ],
    related: [
      "change-pickup-time",
      "kds-future-orders",
      "prep-time-and-scheduling",
      "hold-an-order",
    ],
  },
  {
    slug: "hold-an-order",
    title: "How do I hold an order and take payment later?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Hold**, enter a name and press **Hold order**. The kitchen starts on it. When the guest comes, press **Take payment**.",
    parts: [
      {
        heading: "Send it now, pay later",
        steps: [
          "Add the items and press **Hold**.",
          "Enter the guest's name. For an order **For here**, a table is enough.",
          "Press **Hold order**.",
        ],
      },
      {
        heading: "Take the payment",
        steps: [
          "Press **Orders**, then **Held**.",
          "Press **Take payment** beside the order.",
          "Take the payment as usual.",
        ],
      },
      {
        heading: "Set it aside, so the kitchen waits",
        text: "Use this when a guest isn't ready and the next one is.",
        steps: [
          "Press **Set aside**. The screen is clear for the next order.",
          "To go back to it, press the button that says how many are **set aside**.",
          "Press **Open** beside the order.",
        ],
      },
      {
        points: [
          "An order that's set aside is only on this POS. The kitchen doesn't have it until you take payment or hold it.",
        ],
      },
    ],
    words: [
      "open tab",
      "park",
      "save",
      "unpaid",
      "phone order",
      "call ahead",
      "pay at pickup",
      "suspend",
      "wait",
      "resume",
    ],
    related: ["take-cash", "find-an-order", "order-for-later", "edit-an-order"],
  },
  {
    slug: "add-customer-to-order",
    title: "How do I add a customer to an order?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "On the order, press **Customer**, type a name, phone number or email, and press **Choose**.",
    needs: ["The POS is online."],
    parts: [
      {
        steps: [
          "Press **Order**, then **Customer** beside the name.",
          "Type at least 3 letters of a name, the last 4 digits of a phone number, or an email.",
          "Press **Choose** beside the right person.",
        ],
      },
      {
        heading: "Repeat what they had before",
        steps: [
          "With the customer on the order, press **Past orders**.",
          "Press **Reorder** beside an order. It uses today's prices.",
        ],
      },
      {
        heading: "Somebody new",
        text: "The search finds only people who ordered before.",
        steps: [
          "Choose **To go** and press **Pickup: ASAP**.",
          "Enter the name and phone number, and press **Done**.",
        ],
      },
      {
        points: [
          "To use points, the customer needs an account on your website.",
          "To take the customer off the order, press the X beside the name.",
        ],
      },
    ],
    words: [
      "guest",
      "client",
      "regular",
      "lookup",
      "look up",
      "search",
      "contact",
      "history",
      "same as last time",
      "loyalty",
      "costumer",
    ],
    related: [
      "use-points-or-promo-code-on-pos",
      "customers-list",
      "answer-a-call",
      "take-an-order",
    ],
  },
  {
    slug: "delivery-order-on-pos",
    title: "How do I take a delivery order on the POS?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Choose **Delivery**, enter the name, phone and address, and press **Check address**. Then press **Pay** or **Pay at door**.",
    needs: [
      "**Delivery** is on in the admin, under **Settings**, **Locations**. Without it, the POS doesn't show **Delivery**.",
      "The POS is online.",
      "Your own driver. The POS doesn't book one.",
    ],
    parts: [
      {
        steps: [
          "Press **Order** and add the items.",
          "Choose **Delivery**.",
          "Enter the name, a phone number and the address. Use **Driver note (optional)** for things like a side door.",
          "Press **Check address**. The delivery fee is added to the total.",
          "Press **Pay** to take payment now, or **Pay at door** if the driver collects it.",
        ],
      },
      {
        heading: "While it's on its way",
        steps: [
          "When the food is ready, press **Orders**, then **Mark as ready** beside the order.",
          "When the driver leaves, press **Out for delivery**.",
          "If the driver collected cash, press **Take payment** and enter it when they're back.",
          "Press **Delivered**.",
        ],
      },
      {
        heading: "If the POS doesn't accept it",
        points: [
          "**Outside the delivery area.** Check the address. To deliver there all the same, press **Deliver anyway**.",
          "**Address not found.** Check the spelling with the guest.",
          "The order may be under your minimum order amount for delivery. Add items or change it to **To go**.",
        ],
      },
    ],
    words: [
      "driver",
      "drop off",
      "courier",
      "ship",
      "zone",
      "street",
      "bring",
      "delivery fee",
      "cash on delivery",
      "delivary",
    ],
    related: [
      "set-up-delivery",
      "minimum-order",
      "mark-order-ready",
      "take-cash",
    ],
  },
  {
    slug: "mark-order-ready",
    title: "How do I mark an order ready or picked up?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, then **Mark as ready** beside the order. When the guest has it, press **Picked up** or **Served**.",
    parts: [
      {
        steps: [
          "Press **Orders**, then **Active**.",
          "Press **Mark as ready** beside the order.",
          "When the guest has the food, press **Picked up**. For an order **For here**, the button is **Served**.",
        ],
      },
      {
        heading: "Pressed it by mistake?",
        steps: [
          "Find the order and open it.",
          "Press **Not ready yet**, **Not picked up yet** or **Not served yet**. This works for 24 hours.",
        ],
      },
      {
        points: [
          "If you use the KDS, the order turns to **Ready** when the kitchen finishes it.",
          "An order that isn't paid shows **Take payment** first. You can't hand it over before it's paid.",
        ],
      },
    ],
    words: [
      "done",
      "complete",
      "finished",
      "bump",
      "fulfill",
      "close order",
      "undo",
      "collected",
      "handed over",
      "status",
    ],
    related: [
      "kds-bump-and-recall",
      "find-an-order",
      "emails-to-guests",
      "hold-an-order",
    ],
  },
  {
    slug: "edit-an-order",
    title: "How do I change an order after I sent it?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open the order and press **Edit order**. Add, change or remove items, then press **Save changes**.",
    needs: [
      "The order was taken on the POS and isn't picked up, served or out for delivery.",
      "The POS is online.",
    ],
    parts: [
      {
        steps: [
          "Press **Orders** and open the order.",
          "Press **Edit order**.",
          "Press a menu item to add it. Press an item in the order to change it, or the X to remove it.",
          "Press **Save changes**. The kitchen sees what changed.",
        ],
      },
      {
        heading: "If you remove something the kitchen already has",
        steps: [
          "Choose a reason and press **Remove**.",
          "If you see **Manager approval**, a manager or owner enters their PIN. An owner can turn this off in the admin.",
        ],
      },
      {
        heading: "If the order is already paid",
        points: [
          "If it now costs more, press **Take payment** to charge the difference.",
          "If it costs less, press **Refund** to give the difference back. That needs a manager or owner PIN.",
        ],
      },
      {
        heading: "If there's no edit button",
        points: [
          "Already picked up or served: press **Add items** to start a second order that goes with it.",
          "Website and DoorDash, Grubhub or Uber Eats orders can't be changed here. Cancel a website order and take it again.",
        ],
      },
    ],
    words: [
      "modify",
      "update",
      "add more",
      "remove item",
      "void item",
      "take off",
      "wrong item",
      "forgot",
      "swap",
      "fix",
    ],
    related: [
      "cancel-an-order",
      "kds-changed-or-canceled-orders",
      "change-pickup-time",
      "refund-an-order",
    ],
  },
  {
    slug: "change-pickup-time",
    title: "How do I change the pickup time of an order?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open the order and press **Edit pickup time**. Pick a day and time and press **Save**.",
    needs: [
      "The order is a pickup order for a set time, and the kitchen hasn't started it.",
      "The POS is online.",
    ],
    parts: [
      {
        steps: [
          "Press **Orders** and open the order.",
          "Press **Edit pickup time**.",
          "Pick a day and a time.",
          "Press **Save**.",
        ],
      },
      {
        points: [
          "The guest gets an email with the new time. If the screen says **No email on file. Tell the guest.**, call them.",
          "It works for website orders too.",
          "An order for right away has no **Edit pickup time** button.",
        ],
      },
    ],
    words: [
      "reschedule",
      "move",
      "delay",
      "postpone",
      "earlier",
      "later",
      "different time",
      "running late",
      "push back",
    ],
    related: [
      "order-for-later",
      "edit-an-order",
      "kds-future-orders",
      "accept-online-order",
    ],
  },
  {
    slug: "accept-online-order",
    title: "How do I accept an online order?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, then **New online**, then **Accept** beside the order. With auto-accept on, you don't have to.",
    parts: [
      {
        steps: [
          "Press **Orders**. The number on the button is how many orders are waiting.",
          "Press **New online**.",
          "Press the order to see its items, or press **Accept** beside it. The kitchen gets it then.",
        ],
      },
      {
        heading: "If you can't make it",
        steps: [
          "Open the order and press **Cancel order**.",
          "Choose a reason and press **Cancel order**. A card payment is refunded in full.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
        ],
      },
      {
        points: [
          "If nothing is ever under **New online**, **Auto-accept orders** is on. New orders go straight to **Active** and the kitchen.",
          "When the POS is locked, it says how many new orders came in. Enter your PIN to see them.",
          "If it's too busy, pause online orders for a while.",
        ],
      },
    ],
    words: [
      "confirm",
      "website order",
      "web order",
      "approve",
      "decline",
      "reject",
      "incoming",
      "notification",
      "receive",
      "internet order",
    ],
    related: [
      "auto-accept-orders",
      "pause-online-orders-on-pos",
      "cancel-an-order",
      "change-pickup-time",
    ],
  },
  {
    slug: "pause-online-orders-on-pos",
    title: "How do I pause online orders on the POS?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, **New online**, then **Pause orders**. Choose how long and press **Pause**.",
    needs: [
      "Staff need a manager or owner to enter their PIN.",
      "The POS is online.",
    ],
    parts: [
      {
        steps: [
          "Press **Orders**, then **New online**.",
          "Press **Pause orders**.",
          "Choose **30 minutes**, **1 hour**, **Rest of today** or **Until resumed**.",
          "Press **Pause**.",
          "If you see **Manager approval**, a manager or owner enters their PIN.",
        ],
      },
      {
        heading: "Start again sooner",
        steps: [
          "Press the bar at the top that says online ordering is paused.",
          "Press **Resume**. To pause for longer, choose a time and press **Update time**.",
        ],
      },
      {
        points: [
          "Guests can't order on your website while it's paused. Orders you already have stay.",
          "You can still take orders on the POS.",
          "DoorDash, Grubhub and Uber Eats aren't paused. Pause them in their own apps.",
        ],
      },
    ],
    words: [
      "stop",
      "turn off",
      "too busy",
      "busy mode",
      "website",
      "shut off",
      "close online",
      "snooze",
      "break",
      "unpause",
    ],
    related: [
      "pause-online-orders",
      "accept-online-order",
      "special-hours-and-closures",
      "mark-item-sold-out",
    ],
  },
  {
    slug: "combine-orders",
    title: "How do I combine two orders?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Press **Orders**, open one of the orders, press **Combine orders** and choose the other one.",
    needs: [
      "Both were taken on the POS, aren't paid, and are both **For here** or both **To go** for the same time.",
    ],
    parts: [
      {
        steps: [
          "Press **Orders** and open the order you want to move.",
          "Press **Combine orders**.",
          "Choose **Whole order** or **Some items**. For some items, set how many of each.",
          "Under **Combine with**, choose the other order.",
          "Press **Combine**. For some items, the button says how many you move.",
        ],
      },
      {
        points: [
          "Nothing is sent to the kitchen again.",
          "Deliveries can't be combined. For guests at tables, move or join the tables.",
        ],
      },
    ],
    words: [
      "merge",
      "join",
      "one check",
      "together",
      "same bill",
      "put together",
      "move items",
      "transfer",
      "pay for both",
    ],
    related: [
      "move-or-join-tables",
      "split-a-check",
      "edit-an-order",
      "hold-an-order",
    ],
  },
];
