import { SITE_NAME } from "../site";
import { ACCOUNT } from "./account";
import { CALLS } from "./calls";
import { CHANNELS } from "./channels";
import { CLOCK } from "./clock";
import { DEVICES } from "./devices";
import { DRAWER } from "./drawer";
import { GUESTS } from "./guests";
import { HOURS } from "./hours";
import { KDS } from "./kds";
import { LOYALTY } from "./loyalty";
import { MENU } from "./menu";
import { MONEY } from "./money";
import { ORDERS } from "./orders";
import { PAYMENTS } from "./payments";
import { PICTURES } from "./pictures";
import { POS_SETUP } from "./pos-setup";
import { PRINTERS } from "./printers";
import { PROBLEMS } from "./problems";
import { STAFF_APP } from "./staff-app";
import { TABLES } from "./tables";
import { TEAM } from "./team";
import {
  type HelpArticle,
  type Part,
  type Reader,
  TOPICS,
  type TopicId,
} from "./types";
import { WEBSITE } from "./website";

/** The articles say {name} where the platform is named: src/content/site.ts has it. */
const named = (articles: HelpArticle[]): HelpArticle[] =>
  JSON.parse(JSON.stringify(articles).replaceAll("{name}", SITE_NAME));

/** Puts the picture of an article into its part: the one it names, or the first with steps. */
const pictured = (article: HelpArticle): HelpArticle => {
  const found = PICTURES[article.slug];
  if (!found) return article;
  const { under, ...picture } = found;
  const at = article.parts.findIndex((part) =>
    under ? part.heading === under : part.steps,
  );
  return {
    ...article,
    parts: article.parts.map((part, n) =>
      n === at ? { ...part, picture } : part,
    ),
  };
};

/** Every article, in the order that its topic lists it. */
export const HELP: HelpArticle[] = named(
  [
    POS_SETUP,
    ORDERS,
    PAYMENTS,
    DRAWER,
    TABLES,
    CALLS,
    KDS,
    CLOCK,
    PROBLEMS,
    TEAM,
    DEVICES,
    PRINTERS,
    HOURS,
    MENU,
    WEBSITE,
    CHANNELS,
    LOYALTY,
    GUESTS,
    MONEY,
    ACCOUNT,
    STAFF_APP,
  ]
    .flat()
    .map(pictured),
);

/** The day the articles were last checked against the product. Change it with any of them. */
export const HELP_UPDATED = "2027-01-02";

/** What a new restaurant needs on its first day, for staff and for whoever runs it. */
export const FIRST_DAY: Record<Reader, string[]> = {
  staff: [
    "unlock-the-pos",
    "clock-in-and-out",
    "take-an-order",
    "take-cash",
    "take-card",
    "refund-an-order",
  ],
  manager: [
    "add-team-member",
    "pair-pos-or-kds",
    "add-a-kitchen-printer",
    "change-business-hours",
    "sold-out-in-admin",
    "close-the-drawer",
  ],
};

export const articlePath = (slug: string) => `/help/${slug}`;
export const topicPath = (topic: TopicId) => `/help/topics/${topic}`;

export const articleBy = (slug: string) =>
  HELP.find((article) => article.slug === slug);

export const inTopic = (topic: TopicId) =>
  HELP.filter((article) => article.topic === topic);

/** The topics of a reader that have an article. */
export const topicsFor = (reader: Reader) =>
  (Object.keys(TOPICS) as TopicId[]).filter(
    (topic) =>
      (TOPICS[topic].readers as readonly Reader[]).includes(reader) &&
      inTopic(topic).length > 0,
  );

/** Without the asterisks that mark names on the screen. */
export const plain = (text: string) => text.replaceAll("**", "");

const wordsOf = (part: Part) =>
  [part.heading, part.text, ...(part.steps ?? []), ...(part.points ?? [])]
    .filter(Boolean)
    .join(" ");

/** What the search box fetches once somebody uses it. */
export const searchEntries = () =>
  HELP.map(({ slug, title, answer, topic, place, words, needs, parts }) => ({
    slug,
    title,
    answer: plain(answer),
    topic: TOPICS[topic].name,
    place,
    words: words.join(" "),
    text: plain([...(needs ?? []), ...parts.map(wordsOf)].join(" ")),
  }));
