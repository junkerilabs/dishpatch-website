import type { HelpArticle } from "./types";

export const CHANNELS: HelpArticle[] = [
  {
    slug: "email-orders-from-doordash-grubhub",
    title: "How do DoorDash and Grubhub orders reach the POS?",
    topic: "channels",
    readers: ["manager"],
    place: "Admin",
    answer:
      "{name} can turn their order emails into orders. Turn each one on in **Settings**, **Emails**, **Email orders**.",
    needs: [
      "You're a manager or an owner.",
      "Order emails turned on in your DoorDash or Grubhub account.",
      "The importer, connected to the mailbox that gets those emails. Contact {name} support to set it up.",
    ],
    parts: [
      {
        heading: "Turn it on",
        steps: [
          "In the admin, open **Settings**, then **Emails**.",
          "Go to **Email orders**. It lists **Other website**, **DoorDash** and **Grubhub**.",
          "Choose **Test** first. Emails are checked, but no orders are created.",
          "When {name} support says the test looks right, choose **On**. New orders then show on the POS and KDS.",
        ],
      },
      {
        heading: "If you see “Importer not connected”",
        points: [
          "The program that reads the emails isn't running for this location yet.",
          "Contact {name} support. They ask you for a device code: open **Settings**, **Devices**, press **Create device code**, and choose **Importer**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "When it's **On**, don't type the same orders on the POS too, or the kitchen makes them twice.",
          "DoorDash and Grubhub collect the money from the guest. Nothing is charged in {name}.",
          "Uber Eats orders don't come in this way. Type them on the POS.",
          "To stop, choose **Off**.",
          "To change your menu, prices or hours on DoorDash or Grubhub, use their own sites.",
        ],
      },
    ],
    words: [
      "ubereats",
      "delivery apps",
      "marketplace",
      "third party",
      "integration",
      "tablet",
      "door dash",
      "grub hub",
      "importer",
      "missing orders",
    ],
    related: [
      "record-delivery-app-payment",
      "payment-methods",
      "no-orders-on-kds",
      "pair-pos-or-kds",
    ],
  },
];
