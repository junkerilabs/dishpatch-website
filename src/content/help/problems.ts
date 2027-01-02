import type { HelpArticle } from "./types";

export const PROBLEMS: HelpArticle[] = [
  {
    slug: "internet-is-down",
    title: "The internet is down. What can I still do?",
    topic: "problems",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Keep taking orders and cash on the POS. They're saved and sent when it's back online. Tell the kitchen about each order yourself.",
    parts: [
      {
        heading: "While it's down",
        steps: [
          "Check the top of the POS. It says **Offline**, and a bar under it says since when.",
          "Take orders as usual and press **Pay cash**.",
          "Tell the kitchen about each order. The KDS won't show it until the POS is back online.",
          "Check that the router is on and the device is on the right Wi-Fi.",
        ],
      },
      {
        heading: "When it's back",
        steps: [
          "Unlock the POS. Saved orders are sent by themselves.",
          "Open **Orders**, **On this POS**. Each order should say **Sent as** and its new number.",
          "Bump the ones on the KDS that the kitchen already made.",
          "If one says **Needs attention**, open it, read why, and press **Try again**. Only a manager can remove it.",
        ],
      },
      {
        heading: "What doesn't work offline",
        points: [
          "Cards, gift cards and website orders. New website orders can't reach the POS.",
          "Delivery orders, changes to orders that were already sent, and refunds.",
          "Marking items sold out and closing the drawer.",
          "Bumping on the KDS. It keeps showing the orders it already had.",
        ],
      },
      {
        heading: "What still works",
        points: [
          "A PIN that was used on this POS in the last 7 days.",
          "Clocking in and out.",
          "Receipts and the cash drawer, if the printer is connected to this POS and the local network is up.",
          "**Hold**, for a guest who wants to pay by card later. Take the card once you're back online.",
        ],
      },
    ],
    words: [
      "offline",
      "no connection",
      "wifi",
      "wi-fi",
      "outage",
      "no internet",
      "network",
      "not syncing",
      "router",
      "reconnect",
      "unsent",
    ],
    related: [
      "take-cash",
      "pos-wrong-pin",
      "no-orders-on-kds",
      "printer-does-not-print",
    ],
  },
  {
    slug: "pos-wrong-pin",
    title: "The POS says my PIN is wrong. What now?",
    topic: "problems",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Try once more slowly, then ask a manager to set a new PIN. After too many wrong tries the POS locks until a manager unlocks it in the admin.",
    parts: [
      {
        heading: "If you forgot your PIN",
        steps: [
          "Ask a manager to set a new one in the admin under **Settings**, **Team**.",
          "Enter the new PIN on the POS and press **OK**.",
        ],
      },
      {
        heading: "If it says too many wrong PINs",
        text: "A manager or an owner unlocks the POS in the admin:",
        steps: [
          "Open **Settings**, **Devices**.",
          "Find the POS marked **Locked: too many wrong PINs**.",
          "Press **Unlock**. Staff can enter their PINs again right away.",
        ],
      },
      {
        heading: "Other reasons",
        points: [
          "You don't work at this location. A manager can add the location to your profile.",
          "Your profile was deactivated.",
          "The POS is offline. Then only people who used this POS in the last 7 days can unlock it.",
          "**Not a manager PIN** means that the step needs the PIN of a manager or an owner.",
        ],
      },
    ],
    words: [
      "forgot pin",
      "locked out",
      "passcode",
      "password",
      "can't log in",
      "sign in",
      "incorrect",
      "reset pin",
      "blocked",
    ],
    related: [
      "set-or-change-a-pin",
      "unlock-the-pos",
      "internet-is-down",
      "add-team-member",
    ],
  },
  {
    slug: "printer-does-not-print",
    title: "The printer doesn't print. What can I do?",
    topic: "problems",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Check its power, paper and cover first. Then open **Settings** on the POS and print a test.",
    parts: [
      {
        heading: "Check the printer",
        steps: [
          "Make sure it's on and its network or USB cable is plugged in.",
          "Load paper the right way around and close the cover until it clicks.",
          "Turn it off, wait a few seconds, then turn it on.",
        ],
      },
      {
        heading: "Receipts from the POS",
        steps: [
          "On the POS, open **Settings** and find the card **Receipt printer**.",
          "If it says **None**, press **Add printer**. If a printer is there, press **Edit printer**.",
          "Press **Print test** and read the message.",
          "If the printer isn't responding, compare the **Address** with the one on the printer's self-test page.",
          "Enter the right address, print another test and press **Save**.",
        ],
        points: [
          "A receipt printer from the admin has a card of its own in the POS **Settings**. It says what's wrong and what to do.",
        ],
      },
      {
        heading: "Kitchen tickets",
        points: [
          "Kitchen printers are in the admin under **Settings**, **Printers**. The list says if one is **Offline**, **Out of paper** or has its **Cover open**, and what to do.",
          "Until it works, read the orders on the KDS or the POS.",
        ],
      },
      {
        heading: "Before you print again",
        points: [
          "Look at the paper first. The printer may print what it got before it stopped.",
          "**No receipt** may have been chosen at payment. Open the order and print its receipt again.",
          "On POS 0.6.0, **Settings** is called **Device**.",
        ],
      },
    ],
    words: [
      "not working",
      "broken",
      "receipt",
      "kitchen ticket",
      "out of paper",
      "jam",
      "offline printer",
      "no paper",
      "epson",
      "star",
      "blank",
      "not printing",
      "stopped printing",
    ],
    related: [
      "connect-receipt-printer-to-pos",
      "reprint-or-email-receipt",
      "add-a-kitchen-printer",
      "print-receipt-automatically",
    ],
  },
  {
    slug: "no-orders-on-kds",
    title: "An order doesn't show on the KDS. What now?",
    topic: "problems",
    readers: ["staff", "manager"],
    place: "KDS",
    answer:
      "Check that the KDS says **Live** at the top right and shows the right station. Then look for the order on the POS under **Orders**.",
    parts: [
      {
        heading: "Check the KDS",
        steps: [
          "Look at the top right. If it says **No connection**, check the Wi-Fi and the router. New orders show by themselves once it's back.",
          "Look at the station at the top. Tap the gear and choose **Expo** to see every order.",
          "Tap **Future**. The order may be for later.",
          "Tap the clock button beside **Recall**. Somebody may have bumped it on another KDS.",
        ],
      },
      {
        heading: "Check the order on the POS",
        points: [
          "Under **Orders**, **New online**: the order waits to be accepted. Accept it, and the kitchen gets it.",
          "**Set aside**: the kitchen doesn't get it until you pay or press **Hold**.",
          "**Not sent** at a table: press **Send**.",
          "**On this POS**: the POS was offline. Tell the kitchen about the order.",
        ],
      },
      {
        heading: "If one item is missing",
        points: [
          "It has no station, so only Expo shows it. A manager can give it one in the admin under **Settings**, **Stations**.",
        ],
      },
      {
        heading: "If no order shows at all",
        points: [
          "In the admin under **Settings**, **Devices**, check that the KDS is listed for the right location and **Last seen** says **Now**.",
          "Tickets that nobody bumped disappear 2 hours after closing.",
        ],
      },
    ],
    words: [
      "missing order",
      "missing ticket",
      "blank",
      "empty",
      "not showing",
      "kitchen didn't get",
      "no tickets",
      "not updating",
      "frozen",
    ],
    related: [
      "kds-stations-and-expo",
      "internet-is-down",
      "accept-online-order",
      "set-up-stations",
    ],
  },
];
