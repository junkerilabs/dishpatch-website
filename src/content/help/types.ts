// The help center's articles are data, one file for each area in this folder.
// Every name of a button or a page is in **bold** and is spelled as the screen
// spells it. Nothing else is bold.

/** Who an article is for. The home page of the help center has a group for each. */
export type Reader = "staff" | "manager";

/** The screen that an article is about, as a reader calls it. */
export type Place = "POS" | "KDS" | "Admin" | "Staff app" | "Website";

export type Picture = {
  /** A file in public/help, without the ending: "add-team-member". */
  file: string;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
};

export type Part = {
  /** Left out on the first part of a short article. */
  heading?: string;
  text?: string;
  /** Numbered, one thing to do in each. */
  steps?: string[];
  /** Facts, not things to do. */
  points?: string[];
  picture?: Picture;
};

export type HelpArticle = {
  slug: string;
  /** The question, as somebody asks it: "How do I add a team member?" */
  title: string;
  topic: TopicId;
  readers: Reader[];
  place: Place;
  /** The answer in one or two short sentences. Search results show it too. */
  answer: string;
  /** What has to be there first: a role, a setting, a device. */
  needs?: string[];
  parts: Part[];
  /** The first version of the app that can do this, where an older one is still in use. */
  from?: { app: "POS" | "KDS"; version: string };
  /** What else people type when they look for this. */
  words: string[];
  /** Slugs of two to four other articles. */
  related: string[];
};

export const TOPICS = {
  start: { name: "Getting started", readers: ["staff", "manager"] },
  orders: { name: "Taking orders", readers: ["staff"] },
  payments: { name: "Payments and refunds", readers: ["staff"] },
  drawer: { name: "Cash drawer and end of day", readers: ["staff"] },
  tables: { name: "Tables", readers: ["staff"] },
  calls: { name: "Phone calls", readers: ["staff"] },
  kds: { name: "Kitchen screens (KDS)", readers: ["staff"] },
  clock: { name: "Clocking in and out", readers: ["staff"] },
  problems: {
    name: "When something goes wrong",
    readers: ["staff", "manager"],
  },
  team: { name: "Team, PINs and time sheets", readers: ["manager"] },
  devices: { name: "Devices", readers: ["manager"] },
  printers: { name: "Printers and receipts", readers: ["manager"] },
  hours: { name: "Hours and online ordering", readers: ["manager"] },
  menu: { name: "Menu", readers: ["manager"] },
  website: { name: "Your website", readers: ["manager"] },
  channels: {
    name: "DoorDash, Grubhub and other channels",
    readers: ["manager"],
  },
  loyalty: { name: "Loyalty, promos and gift cards", readers: ["manager"] },
  guests: { name: "Customers, reviews and bookings", readers: ["manager"] },
  money: { name: "Reports, payments and taxes", readers: ["manager"] },
  account: { name: "Your account", readers: ["manager"] },
} as const satisfies Record<string, { name: string; readers: Reader[] }>;

export type TopicId = keyof typeof TOPICS;
