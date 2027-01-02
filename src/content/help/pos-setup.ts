import type { HelpArticle } from "./types";

export const POS_SETUP: HelpArticle[] = [
  {
    slug: "unlock-the-pos",
    title: "How do I unlock the POS?",
    topic: "start",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Enter your own PIN on the lock screen and press **OK**. A PIN has 4 to 6 digits.",
    needs: ["You have a PIN. A manager can set one."],
    parts: [
      {
        steps: [
          "Enter your PIN with the keys on the screen or a keyboard.",
          "Press **OK**. Your name shows at the top right.",
          "When you're done, press **Lock** at the top right.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Use your own PIN. Orders, payments and discounts are saved under your name.",
          "The POS locks by itself when nobody touches it for 2 minutes, unless your restaurant chose another time.",
          "An order you started stays on the screen while the POS is locked.",
          "Your PIN works only at the locations where you work.",
          "Unlocking doesn't clock you in. Use **Clock in or out** for that.",
        ],
      },
    ],
    words: [
      "sign in",
      "log in",
      "login",
      "passcode",
      "pin code",
      "register",
      "till",
      "switch user",
      "change employee",
    ],
    related: [
      "pos-wrong-pin",
      "clock-in-and-out",
      "set-or-change-a-pin",
      "lock-time",
    ],
  },
  {
    slug: "pair-pos-or-kds",
    title: "How do I connect a new POS or KDS?",
    topic: "devices",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Create a device code in the admin under **Settings**, **Devices**. Then enter it on the new device. The code works once, for 15 minutes.",
    needs: [
      "You are an owner or a manager.",
      "The POS or KDS app is on the device. On a Windows computer or an Android tablet, the KDS app is called **{name} Kitchen**.",
      "The device is online.",
    ],
    parts: [
      {
        heading: "Create the code in the admin",
        steps: [
          "Open **Settings**, **Devices**.",
          "Press **Create device code**.",
          "Under **Device type**, choose **POS** or **KDS**.",
          "Enter a **Device name**, such as Front counter.",
          "Press **Create**. Keep the code open, because it won't be shown again.",
        ],
      },
      {
        heading: "Enter it on the device",
        steps: [
          "Open the POS or KDS app. It shows **Enter device code**.",
          "Type the 10 letters and digits, then press **Sign in**.",
          "On a POS, the lock screen shows. Enter your PIN to start.",
          "On a KDS, tap the stations it should show, or **Expo** for all orders. Then press **Show orders**.",
          "If the device asks to open automatically after a restart, press **Allow** and follow the screen.",
        ],
      },
      {
        heading: "If it doesn't work",
        points: [
          "**Wrong or expired code**: create a new code. Each one works once.",
          "**This code is for a POS** or **a KDS**: the code has the wrong device type. Create one for the right type.",
          "**Device code not created**: the POS or KDS isn't turned on for this location. Contact {name} support.",
          "**Device limit reached**: forget a device you no longer use, or contact {name} support for more. **Devices** shows how many you have.",
          "If it asks for the restaurant's web address, type the one shown under the code.",
        ],
      },
    ],
    words: [
      "pair",
      "pairing code",
      "add tablet",
      "install",
      "set up",
      "register",
      "activate",
      "kitchen display",
      "android",
      "windows",
      "new terminal",
    ],
    related: [
      "forget-a-device",
      "connect-receipt-printer-to-pos",
      "set-up-stations",
      "unlock-the-pos",
    ],
  },
  {
    slug: "mark-item-sold-out",
    title: "How do I mark an item sold out?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "On the POS, open **Items** and turn off the switch beside the item. It shows **Sold out** on the POS and your website.",
    needs: ["The POS is online."],
    parts: [
      {
        steps: [
          "Unlock the POS and open **Items**.",
          "Choose the category on the side.",
          "Turn off the switch beside the item. It now says **Sold out**.",
          "Choose how long: **Today** or **Until changed**.",
        ],
      },
      {
        heading: "Put it back on sale",
        steps: [
          "Open **Items** and choose **Sold out** at the top right.",
          "Turn the item's switch back on.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "**Today** is chosen for you. The item comes back by itself at 4 AM.",
          "Anyone who can unlock the POS can do this. It counts for this location only.",
          "The KDS can't mark items sold out. Use the POS or the admin.",
          "Menus on DoorDash, Grubhub and Uber Eats don't change. Mark the item there too.",
          "For a single modifier, such as one topping, use the admin.",
        ],
      },
    ],
    words: [
      "86",
      "eighty six",
      "out of stock",
      "unavailable",
      "ran out",
      "run out",
      "hide dish",
      "soldout",
      "stop selling",
      "back in stock",
    ],
    related: ["sold-out-in-admin", "item-availability", "accept-online-order"],
  },
  {
    slug: "connect-receipt-printer-to-pos",
    title: "How do I connect a receipt printer to the POS?",
    topic: "printers",
    readers: ["manager", "staff"],
    place: "POS",
    answer:
      "On the POS, open **Settings** and press **Add printer**. Choose the printer or enter its address, print a test, then save.",
    needs: [
      "A receipt printer on the same network as the POS. On a Windows computer, a printer that's set up in Windows works too.",
      "For a network printer, its IP address. Most printers print it on their self-test page.",
    ],
    parts: [
      {
        steps: [
          "Unlock the POS and open **Settings**.",
          "On **Receipt printer**, press **Add printer**.",
          "On Windows, choose the printer in the list. If it isn't listed, choose **Network**.",
          "For a network printer, enter a **Name** and the **Address**. The address is on the printer's self-test page.",
          "Press **Print test**. A short receipt marked TEST comes out.",
          "Press **Save**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Do this on each POS. Every POS keeps its own printer.",
          "A cash drawer that's plugged into a network printer opens by itself when you take cash.",
          "This printer also works when the internet is down, as long as the local network is up.",
          "Ask whoever runs your network to keep the printer's address fixed. If it changes, the POS can't find it.",
          "Kitchen tickets come from printers in the admin, not from this one.",
          "On POS 0.6.0, **Settings** is called **Device**.",
        ],
      },
    ],
    from: { app: "POS", version: "0.6.2" },
    words: [
      "epson",
      "star",
      "thermal",
      "usb",
      "ip address",
      "bluetooth",
      "network printer",
      "windows printer",
      "cash drawer",
      "set up",
    ],
    related: [
      "print-receipt-automatically",
      "printer-does-not-print",
      "add-a-kitchen-printer",
      "open-the-drawer",
    ],
  },
  {
    slug: "lock-time",
    title: "How do I change when the POS locks?",
    topic: "devices",
    readers: ["manager", "staff"],
    place: "POS",
    answer:
      "On the POS, open **Settings** and choose a time under **Require PIN after**: 1, 2, 5 or 15 minutes, or **Never**.",
    needs: [
      "You are an owner or a manager, or one is there to enter their PIN.",
    ],
    parts: [
      {
        steps: [
          "Unlock the POS and open **Settings**.",
          "Under **Require PIN after**, choose a time.",
          "If it asks for a **Manager PIN**, a manager or an owner enters theirs.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The time counts from the last touch or key. It starts at 2 minutes.",
          "It counts for this POS only. Change it on each one.",
          "With **Never**, anyone at the counter can work under the last person's name. Press **Lock** when you leave.",
          "On POS 0.6.0 you can't change it. The POS locks after 2 minutes, and about every 15 minutes while you work.",
        ],
      },
    ],
    from: { app: "POS", version: "0.6.2" },
    words: [
      "auto lock",
      "timeout",
      "time out",
      "screen lock",
      "keeps locking",
      "logs out",
      "asks for pin",
      "too often",
      "idle",
      "stay unlocked",
    ],
    related: ["unlock-the-pos", "pos-wrong-pin", "update-the-app"],
  },
  {
    slug: "zoom-and-dark-mode",
    title: "How do I make the POS bigger, smaller or dark?",
    topic: "devices",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "On the POS, open **Settings**. Under **Zoom**, choose 80% to 120%. Under **Appearance**, choose **Auto**, **Light** or **Dark**.",
    parts: [
      {
        steps: [
          "Unlock the POS and open **Settings**.",
          "Under **Zoom**, choose a size. 100% is the usual one.",
          "Under **Appearance**, choose **Light** or **Dark**. **Auto** follows the device.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "On a keyboard, press Ctrl and plus to zoom in, Ctrl and minus to zoom out, and Ctrl and 0 for 100%.",
          "Anyone can change this. It counts for this POS only.",
          "A KDS has its own **Text size** and **Appearance** in its settings.",
        ],
      },
    ],
    from: { app: "POS", version: "0.6.2" },
    words: [
      "font size",
      "text size",
      "too small",
      "too big",
      "night mode",
      "light mode",
      "scale",
      "magnify",
      "screen size",
      "brightness",
    ],
    related: ["kds-screen-settings", "lock-time", "update-the-app"],
  },
  {
    slug: "print-receipt-automatically",
    title: "How do I print a receipt for every payment?",
    topic: "printers",
    readers: ["manager", "staff"],
    place: "POS",
    answer:
      "On the POS, open **Settings** and turn on **Print receipts automatically**. A receipt then prints with each payment.",
    needs: ["A receipt printer is connected."],
    parts: [
      {
        steps: [
          "Unlock the POS and open **Settings**.",
          "On the card **Receipt printer**, turn on **Print receipts automatically**.",
          "At the next payment, check that the receipt comes out.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "When you take a payment, **Print** is already chosen under **Receipt**. You can still choose **Email** or **No receipt** for a guest.",
          "It counts for this POS only. Turn it on at each one.",
          "It's for payments on the POS. Receipts for website orders are set in the admin under **Settings**, **Printers**.",
        ],
      },
    ],
    from: { app: "POS", version: "0.6.2" },
    words: [
      "auto print",
      "always print",
      "customer copy",
      "stop printing",
      "turn off receipts",
      "save paper",
      "automatic receipt",
    ],
    related: [
      "connect-receipt-printer-to-pos",
      "reprint-or-email-receipt",
      "print-settings",
      "printer-does-not-print",
    ],
  },
  {
    slug: "add-card-reader",
    title: "How do I connect a card reader to the POS?",
    topic: "devices",
    readers: ["manager"],
    place: "POS",
    answer:
      "On the POS, open **Settings**, press **Add reader** on the **Card readers** card, and enter the code from the reader's screen.",
    needs: [
      "You are an owner or a manager.",
      "Card payments are connected with Stripe for your location.",
      "A Stripe smart reader that's on and online.",
    ],
    parts: [
      {
        steps: [
          "On the reader, swipe from the left edge, tap **Settings**, then **Generate pairing code**.",
          "On the POS, open **Settings**. On **Card readers**, press **Add reader**, or **Edit** if there's one already.",
          "Enter the **Pairing code** from the reader.",
          "Enter a **Name**, such as Front counter, and press **Add reader**.",
          "Check that the reader says **Online**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Add a reader once. Every POS at the location can use it.",
          "If the reader says **Offline**, check its power and its internet.",
          "To remove one, press **Edit**, then **Remove** twice.",
          "If you don't see **Card readers**, card payments aren't set up yet.",
        ],
      },
    ],
    words: [
      "terminal",
      "stripe",
      "s700",
      "s710",
      "credit card",
      "tap to pay",
      "chip",
      "emv",
      "pair reader",
      "card machine",
    ],
    related: [
      "take-card",
      "connect-card-payments",
      "payment-methods",
      "pair-pos-or-kds",
    ],
  },
  {
    slug: "forget-a-device",
    title: "How do I remove a POS or KDS?",
    topic: "devices",
    readers: ["manager"],
    place: "Admin",
    answer:
      "In the admin, open **Settings**, **Devices**, press **Forget** beside the device and confirm. It's signed out.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        heading: "In the admin",
        steps: [
          "Open **Settings**, **Devices**.",
          "Press **Forget** beside the device.",
          "Press **Forget device**.",
        ],
      },
      {
        heading: "On the POS itself",
        steps: [
          "Open **Settings** and press **Forget device** at the bottom.",
          "Press **Forget**. Staff need the PIN of a manager or an owner.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Is a tablet lost or stolen? Forget it in the admin right away.",
          "First check that the POS has no unsent orders. They stay on it until it's connected to the same location again.",
          "Forgetting a device makes room for another one in your device limit.",
          "To use it again, create a new device code.",
          "A KDS can only be forgotten in the admin.",
        ],
      },
    ],
    words: [
      "unpair",
      "disconnect",
      "delete device",
      "sign out",
      "log out",
      "lost tablet",
      "stolen",
      "replace",
      "old tablet",
      "device limit",
    ],
    related: ["pair-pos-or-kds", "internet-is-down", "deactivate-team-member"],
  },
  {
    slug: "open-app-at-start",
    title: "How do I make the POS or KDS open by itself?",
    topic: "devices",
    readers: ["manager"],
    place: "POS",
    answer:
      "Turn on **Open when computer starts** or **Open when tablet starts** in the settings of the POS or KDS.",
    parts: [
      {
        heading: "On a POS",
        steps: [
          "Unlock the POS and open **Settings**.",
          "Turn on **Open when computer starts**. On a tablet it's **Open when tablet starts**.",
        ],
      },
      {
        heading: "On a KDS",
        steps: [
          "Tap the gear at the top right.",
          "Turn on **Open when computer starts** or **Open when tablet starts**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "An Android tablet opens a page of its own. Find the app in the list, allow it, then go back.",
          "On Windows it's on from the start. The app opens when somebody signs in to Windows.",
          "If the tablet has a PIN or pattern, the app opens after you unlock the tablet.",
          "On Windows, press F11 to fill the whole screen or to leave it.",
          "On POS 0.6.0, **Settings** is called **Device**.",
        ],
      },
    ],
    words: [
      "autostart",
      "auto start",
      "startup",
      "reboot",
      "restart",
      "power outage",
      "full screen",
      "fullscreen",
      "kiosk",
      "display over other apps",
    ],
    related: ["pair-pos-or-kds", "update-the-app", "kds-screen-settings"],
  },
  {
    slug: "update-the-app",
    title: "How do I update the POS or KDS?",
    topic: "devices",
    readers: ["manager", "staff"],
    place: "POS",
    answer:
      "When updates are on, they install by themselves at night. To do it now, open **Updates**, press **Check now**, then **Install now**.",
    parts: [
      {
        heading: "On a POS",
        steps: [
          "Press **Lock**. The version is at the bottom left of the lock screen.",
          "Tap the version to open **Updates**.",
          "Press **Check now**.",
          "If an update is ready, press **Install now**, then **Install**. The POS restarts in about a minute.",
        ],
      },
      {
        heading: "On a KDS",
        steps: [
          "Tap the gear at the top right and go down to **Updates**.",
          "Press **Check now**. If an update is ready, press **Install now**, then **Install**.",
          "Do this when no tickets are open. The screen goes blank while it restarts.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Updates go in between 3 and 6 AM or while you're closed, and never with an order open or unsent. Leave the device on and online.",
          "Under **Check for updates**, choose **Daily**, **Weekly** or **Manual**.",
          "If it says **updates off**, or you see no version on the lock screen, contact {name} support for the new version.",
          "Your settings, printer and connection stay after an update.",
        ],
      },
    ],
    words: [
      "upgrade",
      "new version",
      "latest version",
      "version number",
      "old version",
      "download",
      "release",
      "0.6.2",
      "0.6.1",
      "out of date",
    ],
    related: ["pair-pos-or-kds", "open-app-at-start", "internet-is-down"],
  },
];
