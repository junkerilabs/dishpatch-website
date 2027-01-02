import type { FaqItem } from "@/components/faq";
import { SITE_NAME } from "./site";

/** "Questions owners ask" on the home page. The id is the question's own link: /#faq-point-of-sale. */
export const HOME_FAQ: FaqItem[] = [
  {
    id: "faq-point-of-sale",
    question: "Do I have to change my point of sale?",
    answer:
      "No. Keep the POS you already have: there is nothing to rip out or replace. Orders arrive in a browser or on a tablet, and a ticket can print in the kitchen.",
  },
  {
    id: "faq-delivery",
    question: `Does ${SITE_NAME} deliver the food?`,
    answer:
      "No. For now, delivery is by your own drivers. You draw the delivery zones and set the fee and minimum order for each one. Guests who choose pickup collect at the counter.",
  },
  {
    id: "faq-who-builds",
    question: "Do I build the website myself?",
    answer:
      "No. We design and build it from your menu, your photos and your brand, and you see it before it goes live. After that you change photos, text, home page sections and pop-ups yourself in the admin. For a change to the design, send a note from the Website screen and we make it.",
  },
  {
    id: "faq-own-domain",
    question: "Can the site use my own domain name?",
    // The board says "Add the domain in the admin". Only a Dishpatch operator
    // can add a domain today, so the answer says what really happens (DWEB-14).
    answer:
      "Yes. We connect your domain with you: you add one TXT record at your domain provider, and the site moves to your domain once the record is found.",
  },
  {
    id: "faq-payment",
    question: "Who does the guest pay, and how do I get the money?",
    answer:
      "Card payments are taken through your own Stripe account and paid out to your bank by Stripe. Guests can also pay cash at pickup or on delivery if you allow it.",
  },
  {
    id: "faq-guest-account",
    question: "Do guests need an account?",
    answer:
      "No. A guest can check out with a name, an email address and a phone number, and gets a link to follow the order. Signing in adds order history and rewards.",
  },
  {
    id: "faq-locations",
    question: "I have more than one location. Does that work?",
    answer:
      "Yes. Each location has its own hours, delivery zones, sold-out items and printer. Guests pick a location first, and you sign in once for all of them. Prices are for one location, and each location is on its own plan.",
  },
];
