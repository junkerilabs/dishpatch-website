import type { HelpArticle } from "./types";

export const CALLS: HelpArticle[] = [
  {
    slug: "answer-a-call",
    title: "How do I take an order from a phone call?",
    topic: "calls",
    readers: ["staff"],
    place: "POS",
    answer:
      "When the phone rings, the POS shows who is calling. Answer the phone, then press **New order** or **Save and start order**.",
    needs: [
      "Caller ID is set up for your location.",
      "The POS is unlocked. If it's locked, it says **Incoming call**. Enter your PIN to see who it is.",
    ],
    parts: [
      {
        heading: "A caller you know",
        steps: [
          "Look at their name, open order, last order and note.",
          "Press **New order**, or **Reorder** to start with the same items as last time.",
          "Add the items, then press **Hold** or **Pay**. The name and number are already on the order.",
        ],
      },
      {
        heading: "A new caller",
        steps: [
          "Ask for the name and check the one on the screen.",
          "Add a **Customer note** if it helps next time.",
          "Press **Save and start order**. If the number is hidden, press **Start order**.",
        ],
      },
      {
        heading: "During another order",
        steps: [
          "The call shows in a small card at the bottom. Press **Keep order, start new**.",
          "Take the caller's order.",
          "Press **Go back** at the top of the order to return to the first one.",
        ],
      },
      {
        heading: "Missed calls",
        steps: [
          "Open **Calls**, then **Missed**.",
          "Call the guest back from your phone.",
          "Open the call and press **Called back**, or press **New order** to take their order.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The POS doesn't answer or record calls. Use your phone for that.",
          "Calls are deleted after 90 days.",
          "With a USB modem, every call says **Unknown**, because it can't tell if somebody picked up. Missed calls need a caller ID box.",
        ],
      },
    ],
    words: [
      "caller id",
      "telephone",
      "phone order",
      "ringing",
      "popup",
      "missed call",
      "call back",
      "regular customer",
      "same again",
    ],
    related: [
      "set-up-caller-id",
      "add-customer-to-order",
      "hold-an-order",
      "order-for-later",
    ],
  },
  {
    slug: "set-up-caller-id",
    title: "How do I set up caller ID?",
    topic: "calls",
    readers: ["manager"],
    place: "POS",
    answer:
      "Connect a caller ID modem or box to a Windows POS. Then open **Settings**, **Caller ID** on that POS and turn on **Show calls**.",
    needs: [
      "A POS on a Windows computer.",
      "Caller ID from your phone company, with the caller's name if you want it.",
      "A USB modem with caller ID for a regular phone line, or a CallerID.com Vertex or Whozz Calling (Ethernet) box.",
      "You are an owner or a manager.",
    ],
    parts: [
      {
        heading: "With a USB modem",
        steps: [
          "Plug the modem into the Windows computer, and the phone line into the modem's **LINE** jack.",
          "On the POS, open **Settings**. On the card **Caller ID**, press **Open**.",
          "Check that **Modem** says **Listening**.",
          "Set **Show calls** to **On**.",
          "Press **Test call** to see the popup. Then call the restaurant from a cell phone.",
        ],
      },
      {
        heading: "With a caller ID box",
        steps: [
          "Connect the phone line to the box, and the box to the same network as the POS.",
          "On the POS, open **Settings**, **Caller ID**, and set **Caller ID box** to **On**.",
          "If Windows asks, allow the app on private networks.",
          "Set **Show calls** to **On**, then call the restaurant to test.",
        ],
      },
      {
        heading: "If calls don't show",
        points: [
          "**No modem**: check the cable or try another USB port.",
          "**In use**: another program uses the modem, such as a fax program. Close it.",
          "**No number received** under **Last call**: ask the phone company to turn on caller ID for that line.",
          "**No caller ID**: the modem doesn't support it. Use another one.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "**Show calls** counts for every POS at the location, tablets too. It's the same switch as **Caller ID** in the admin under **Settings**, **Devices**.",
          "Only the Windows POS hears the line, so keep it on.",
          "On POS 0.6.0, **Settings** is called **Device**.",
        ],
      },
    ],
    words: [
      "phone line",
      "telephone",
      "landline",
      "vertex",
      "whozz calling",
      "agptek",
      "who is calling",
      "popup",
      "voip",
    ],
    related: ["answer-a-call", "pair-pos-or-kds", "customers-list"],
  },
];
