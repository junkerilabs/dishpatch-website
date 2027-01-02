import type { HelpArticle } from "./types";

export const GUESTS: HelpArticle[] = [
  {
    slug: "customers-list",
    title: "How do I find a customer and see what they ordered?",
    topic: "guests",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Customers** and search by name, email or phone. Press the name to see their orders, favorites and points.",
    needs: [
      "You are an owner or a manager. Managers see guests of their own locations, with contact details partly hidden.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Customers**.",
          "Type a name, an email or a phone number in the search box. Managers type the whole email.",
          "Press the guest's name. A panel opens with favorites and recent orders.",
          "Press an order number to open that order.",
        ],
      },
      {
        heading: "Groups",
        text: "Press a group above the list to see only those guests.",
        points: [
          "**Members**: guests in your loyalty program.",
          "**New this month**: guests with their first order this month.",
          "**Regulars**: guests with 3 orders or more in the last 6 months.",
          "**Not seen in 60 days**: guests who stopped ordering.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Press **Orders**, **Spent** or **Last order** at the top of the list to sort it.",
          "An owner can download the list with **Export CSV**. Each download is recorded in the activity log.",
          "An owner can stop a guest's account from signing in with **Disable account**. Their orders and points are kept.",
        ],
      },
    ],
    words: [
      "client",
      "contact list",
      "order history",
      "crm",
      "phone lookup",
      "email list",
      "best customers",
      "costumer",
    ],
    related: [
      "add-customer-to-order",
      "loyalty-program",
      "campaigns-and-offer-emails",
    ],
  },
  {
    slug: "reviews",
    title: "How do I show Google or Yelp reviews on my website?",
    topic: "guests",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Reviews**, copy the review into **Add review** and press **Add review**. Your website shows the 6 newest.",
    needs: [
      "You are an owner or a manager.",
      "The section **Guest reviews** is on under **Website**, **Home page**.",
    ],
    parts: [
      {
        heading: "Add a review",
        steps: [
          "In the admin, open **Reviews**.",
          "Under **Add review**, type the **Reviewer name** and choose the **Rating**.",
          "Paste the text exactly as the guest posted it.",
          "Set **Date posted** and choose the **Source**: **Google**, **Yelp** or **Other**.",
          "Leave **Show on website** checked and press **Add review**.",
        ],
      },
      {
        heading: "Hide or remove a review",
        points: [
          "Turn off the switch beside a review to hide it. You can show it again later.",
          "Press the X beside it to remove it. That can't be undone.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Reviews don't come in by themselves, and guests can't write one on your website.",
          "Answer a review on Google or Yelp, not here.",
          "Use only real reviews, and don't change the words.",
        ],
      },
    ],
    words: [
      "rating",
      "stars",
      "feedback",
      "testimonial",
      "bad review",
      "comments",
      "reply to review",
      "reveiw",
    ],
    related: ["edit-website", "website-colors-and-photos", "customers-list"],
  },
];
