import type { HelpArticle } from "./types";

export const HOURS: HelpArticle[] = [
  {
    slug: "change-business-hours",
    title: "How do I change business hours?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**, change the times under **Business hours**, and press **Save hours**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**. The **Locations** tab opens first.",
          "If you have more than one location, press its name at the top.",
          "Under **Business hours**, turn on the switch for each day you're open.",
          "Type the opening and closing time for each day.",
          "To close for part of the day, press **Add hours** and type the second opening. A day can have up to three.",
          "Press **Save hours**. You see **Saved.**",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "A closing time after midnight is fine. The page shows **next day** beside it.",
          "These hours decide when guests can order on your website.",
          "Online orders can stop a little before closing. Set the minutes under **Ordering**, **Cutoff time before closing (minutes)**.",
          "**Copy to** copies the saved hours to another location and replaces the hours there.",
          "For one holiday or event, use **Special hours** and leave the weekly hours alone.",
        ],
      },
    ],
    words: [
      "opening hours",
      "closing time",
      "schedule",
      "store hours",
      "lunch break",
      "weekend",
      "split hours",
      "closed monday",
      "last order",
    ],
    related: [
      "special-hours-and-closures",
      "pause-online-orders",
      "prep-time-and-scheduling",
      "website-hours-and-contact",
    ],
  },
  {
    slug: "pause-online-orders",
    title: "How do I pause online orders?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Orders** in the admin, press **Pause orders**, and choose how long. Press **Resume orders** to start again sooner.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Pause",
        steps: [
          "In the admin, open **Orders**.",
          "If you have more than one location, choose it at the top of the menu.",
          "Press **Pause orders**.",
          "Choose **30 minutes**, **1 hour** or **Rest of today**. You see **Orders paused until** and the time.",
        ],
      },
      {
        heading: "Resume",
        steps: ["Press **Resume orders** on the same page."],
        points: [
          "If you do nothing, orders start again by themselves when the time is up.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "This pauses orders on your website only. To pause DoorDash, Grubhub or Uber Eats, use their own apps or tablets.",
          "You can still take orders on the POS.",
          "**Rest of today** lasts until you close tonight.",
          "If order scheduling is on, guests can still order for a time after the pause.",
          "The same buttons are in **Settings**, **Locations**, **Pause orders**.",
          "To stop online orders until you turn them on again, turn off **Online ordering** in **Settings**, **Locations**, **Ordering**, and press **Save ordering**.",
        ],
      },
    ],
    words: [
      "stop orders",
      "busy",
      "turn off online ordering",
      "too many orders",
      "rush",
      "kitchen behind",
      "snooze",
      "close early",
      "website orders off",
      "unpause",
    ],
    related: [
      "pause-online-orders-on-pos",
      "special-hours-and-closures",
      "change-business-hours",
      "prep-time-and-scheduling",
    ],
  },
  {
    slug: "payment-methods",
    title: "How do I choose the POS payment methods?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Payment methods**. Turn DoorDash, Grubhub and Uber Eats on or off, or press **Add payment method**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Show delivery services on the POS",
        steps: [
          "In the admin, open **Settings**, then **Payment methods**.",
          "Under **Delivery services**, turn on the ones you sell through. Each becomes a button on the POS pay screen.",
        ],
      },
      {
        heading: "Add your own payment method",
        text: "For example, a check, a house account or a paper voucher.",
        steps: [
          "Press **Add payment method**.",
          "Type a **Name** of up to 24 characters and press **Add**. It shows on the POS pay screen.",
          "To change the order of the buttons, drag them under **Custom**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "**Cash** and **Card** are always on.",
          "Delivery services and your own methods only record how an order was paid. They don't charge anyone.",
          "You can't delete your own method, because past orders use it. Turn it off and it leaves the POS.",
          "You can show up to 15 of your own methods at once.",
          "These are for the POS. How guests pay on your website is in **Settings**, **Locations**, **Ordering**, under **Payment methods**.",
        ],
      },
    ],
    words: [
      "tender",
      "custom tender",
      "ways to pay",
      "payment type",
      "check",
      "house account",
      "voucher",
      "zelle",
      "venmo",
      "pay button",
      "ubereats",
    ],
    related: [
      "record-delivery-app-payment",
      "fix-payment-type",
      "connect-card-payments",
      "take-card",
    ],
  },
  {
    slug: "special-hours-and-closures",
    title: "How do I close for a holiday?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**. Under **Special hours**, press **Add date**, pick the day, choose **Closed**, and press **Save**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**. The **Locations** tab opens first.",
          "Under **Special hours**, press **Add date**.",
          "Choose the **Date**.",
          "Choose **Closed**, or choose **Special hours** and type when you open and close that day.",
          "Type a **Note for guests (optional)**, such as “Closed for the holiday”.",
          "Press **Save**. The date appears in the list.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Special hours replace the weekly hours on that date only.",
          "Add each date by itself. For a week off, add seven dates.",
          "The list shows the next month. A date further ahead is saved too, and shows once it's closer.",
          "Press **Remove** beside a date to go back to your regular hours.",
          "To stop online orders right now, use **Pause orders**.",
        ],
      },
    ],
    words: [
      "holiday hours",
      "christmas",
      "thanksgiving",
      "vacation",
      "closed day",
      "snow day",
      "private event",
      "early closing",
      "special days",
      "new year",
    ],
    related: [
      "change-business-hours",
      "pause-online-orders",
      "announcement",
      "prep-time-and-scheduling",
    ],
  },
  {
    slug: "prep-time-and-scheduling",
    title: "How do I change prep time or allow scheduling?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**, **Ordering**. Change **Prep time (minutes)** or **Allow order scheduling**, then press **Save ordering**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Change prep time",
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Type how long an order takes in **Prep time (minutes)**.",
          "If pickup and delivery differ, fill in **Pickup prep time (minutes)** and **Delivery prep time (minutes)**. Include the drive for delivery.",
          "Press **Save ordering**. You see **Saved.**",
        ],
      },
      {
        heading: "Let guests order for later",
        steps: [
          "In the same place, turn on **Allow order scheduling**.",
          "Type the **Maximum days ahead**, from 1 to 30.",
          "Press **Save ordering**.",
        ],
      },
      {
        heading: "Stop orders before closing",
        steps: [
          "Type the minutes in **Cutoff time before closing (minutes)**. With 30, a place that closes at 9:00 takes online orders until 8:30.",
          "Press **Save ordering**.",
        ],
      },
    ],
    words: [
      "preparation time",
      "wait time",
      "how long",
      "eta",
      "ready time",
      "pre-order",
      "preorder",
      "future orders",
      "advance orders",
      "last order",
      "pickup time",
    ],
    related: [
      "change-business-hours",
      "kds-future-orders",
      "order-for-later",
      "auto-accept-orders",
    ],
  },
  {
    slug: "auto-accept-orders",
    title: "How do I accept online orders automatically?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**, **Ordering**, turn on **Auto-accept orders**, and press **Save ordering**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Turn on **Auto-accept orders**.",
          "Press **Save ordering**. New online orders now go to the kitchen without staff review.",
        ],
      },
      {
        heading: "If you turn it off",
        points: [
          "Each online order waits until someone accepts it on the POS or in the admin.",
          "Check **Settings**, **Printers** too. With **When an order is placed**, tickets print before anyone accepts the order.",
          "Someone has to watch for new orders, or guests wait.",
        ],
      },
    ],
    words: [
      "auto accept",
      "confirm orders",
      "approve orders",
      "manual accept",
      "review orders",
      "decline",
      "reject",
      "auto confirm",
      "orders waiting",
    ],
    related: [
      "accept-online-order",
      "print-settings",
      "pause-online-orders",
      "prep-time-and-scheduling",
    ],
  },
  {
    slug: "set-up-delivery",
    title: "How do I set up delivery?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Turn on **Delivery** in **Settings**, **Locations**, **Ordering**. Then add where you deliver in **Delivery zones**.",
    needs: [
      "You're a manager or an owner.",
      "Your own drivers. {name} doesn't send a driver.",
    ],
    parts: [
      {
        heading: "1. Turn on delivery",
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Turn on **Delivery**.",
          "Type the usual **Delivery fee**, **Minimum delivery order amount** and **Delivery prep time (minutes)**.",
          "Under **Payment methods**, select **Cash on delivery** if your drivers take cash.",
          "Press **Save ordering**.",
        ],
      },
      {
        heading: "2. Add a delivery zone",
        steps: [
          "Open the **Delivery zones** tab. If you see **This location isn’t on the map**, press **Add to map**.",
          "Press **Add zone** and type a **Name**.",
          "Choose **Radius** and type the distance, or choose **Drawn area** and drag the corners on the map.",
          "Type a fee or minimum only if this zone differs from the usual ones.",
          "Press **Save**.",
        ],
      },
      {
        heading: "3. Check it",
        steps: [
          "Under **Check an address**, type a guest's address and press **Check address**.",
          "You see the zone, the delivery fee and the minimum, or **Outside delivery zones**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Guests can't order delivery until there is at least one zone.",
          "If zones overlap, guests pay the lowest delivery fee whose minimum order they meet.",
          "You can add up to 20 zones per location.",
        ],
      },
    ],
    words: [
      "delivery area",
      "delivery radius",
      "delivery fee",
      "miles",
      "driver",
      "map",
      "zip code",
      "delivery setup",
      "how far",
      "distance",
      "drop off",
    ],
    related: [
      "minimum-order",
      "delivery-order-on-pos",
      "prep-time-and-scheduling",
      "connect-card-payments",
    ],
  },
  {
    slug: "minimum-order",
    title: "How do I set a minimum order amount?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**, **Ordering**, type an amount in **Minimum order amount**, and press **Save ordering**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Type the amount in **Minimum order amount**. Type 0 for no minimum.",
          "If pickup and delivery differ, fill in **Minimum pickup order amount** and **Minimum delivery order amount**.",
          "Press **Save ordering**. You see **Saved.**",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If you leave the pickup or delivery amount blank, **Minimum order amount** applies.",
          "A delivery zone can have its own minimum. Open **Settings**, **Delivery zones**, and press **Edit** beside the zone.",
        ],
      },
    ],
    words: [
      "smallest order",
      "order minimum",
      "at least",
      "delivery minimum",
      "too small",
      "minimum spend",
      "basket",
      "min order",
    ],
    related: [
      "set-up-delivery",
      "prep-time-and-scheduling",
      "order-on-the-website",
    ],
  },
  {
    slug: "website-tips",
    title: "How do I let guests tip on the website?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**, **Ordering**, turn on **Tips**, type the percentages, and press **Save ordering**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Turn on **Tips**.",
          "Type up to six **Tip percentages**, such as 10, 15, 20.",
          "Press **Save ordering**. Guests see these choices at checkout.",
        ],
      },
    ],
    words: [
      "gratuity",
      "tip buttons",
      "tipping",
      "tip suggestions",
      "checkout tip",
      "service tip",
      "online tip",
    ],
    related: ["add-a-tip", "connect-card-payments", "order-on-the-website"],
  },
  {
    slug: "add-a-location",
    title: "How do I add another location?",
    topic: "hours",
    readers: ["manager"],
    place: "Admin",
    answer:
      "An owner opens **Settings**, **Locations**, presses **Create location**, fills in the form, then sets its hours.",
    needs: [
      "You're an owner.",
      "Contact {name} support about the new location's subscription and add-ons.",
    ],
    parts: [
      {
        heading: "Create it",
        steps: [
          "In the admin, open **Settings**. On the **Locations** tab, press **Create location**.",
          "Type the **Location name**, **Phone** and address.",
          "Check the **URL name**, **Order number prefix** and **Currency**. You can't change these three later.",
          "Choose the **Time zone**.",
          "Press **Create location**. Its settings open.",
        ],
      },
      {
        heading: "Before it takes orders",
        steps: [
          "Set **Business hours** and press **Save hours**. Until then it takes no orders.",
          "Open **Taxes and fees** and set the tax rate.",
          "Open **Payments** and press **Set up Stripe**. Each location needs its own card payment setup.",
          "Check prices and items in **Menu**.",
          "Open each person in **Team** and select the new location under **Locations**.",
          "Add its printers in **Printers** and its POS and KDS in **Devices**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The new location shows on your website right away.",
          "To close a location for good, an owner presses **Deactivate** at the bottom of its settings. Only {name} support can reactivate it.",
        ],
      },
    ],
    words: [
      "second restaurant",
      "new store",
      "branch",
      "franchise",
      "multiple locations",
      "another address",
      "open new restaurant",
      "expand",
      "close location",
    ],
    related: [
      "change-business-hours",
      "taxes-and-fees",
      "connect-card-payments",
      "pair-pos-or-kds",
    ],
  },
];
