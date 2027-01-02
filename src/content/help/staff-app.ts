import type { HelpArticle } from "./types";

export const STAFF_APP: HelpArticle[] = [
  {
    slug: "use-the-staff-app",
    title: "How do I use the staff app on my phone?",
    topic: "start",
    readers: ["staff", "manager"],
    place: "Staff app",
    answer:
      "Sign in with your restaurant's web address and your admin email and password. Then follow orders and mark items sold out.",
    needs: [
      "The **{name} Staff** app on your phone. It isn't in the app stores yet, so contact {name} support to get it.",
      "An email and password for the admin. A POS PIN doesn't work here.",
    ],
    parts: [
      {
        heading: "Sign in",
        steps: [
          "Open the app.",
          "Type the **Restaurant web address**, such as yourrestaurant.com.",
          "Type your **Email** and **Password**.",
          "Press **Sign in**. If you see **Enter your code**, type the code from your authentication app.",
        ],
      },
      {
        heading: "Handle an order",
        steps: [
          "Open **Orders**. The tabs are **New**, **In progress**, **Ready** and **Later**.",
          "Press an order to see its items, or to press **Call**.",
          "Press the button at the bottom to move it on, such as **Accept and start**, then **Mark as ready**.",
        ],
      },
      {
        heading: "Take an order at the table",
        steps: [
          "In **Orders**, press **New order** and choose **For here** or **To go**.",
          "Choose the table or type a name, then press **Choose items**.",
          "Press each item, then **View order**.",
          "Press **Send to kitchen**. Guests pay at the POS.",
        ],
      },
      {
        heading: "What else it does",
        points: [
          "**Menu**: turn off an item that's sold out, for today or until you change it.",
          "**Today**: see if online ordering is on and if the printers work. Managers also see sales and can pause orders.",
          "**Bookings**: see who's coming.",
          "**Settings**: managers change business hours, online ordering and emails, add team members and change PINs.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "If your phone is offline, an order you take waits on the phone as **Not sent yet**. It goes out when you're connected again.",
          "You can't clock in or take payments in this app. Use the POS.",
          "To lock the app with your fingerprint or face, open **Settings**, **This phone**.",
          "Lost your phone? Sign in to the admin on another device and press **Sign out everywhere** under **Security**.",
        ],
      },
    ],
    words: [
      "mobile app",
      "phone app",
      "iphone",
      "android",
      "download app",
      "handheld",
      "server app",
      "waiter app",
      "manager app",
      "app store",
      "order pad",
    ],
    related: [
      "sign-in-to-admin",
      "mark-item-sold-out",
      "pause-online-orders",
      "add-team-member",
    ],
  },
];
