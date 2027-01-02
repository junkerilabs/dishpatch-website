// Finds the help articles for what somebody typed. Every word has to be in the
// article, as it is, as the start of a longer word, or with a small typing
// mistake. Where no article has them all, the ones with most of them come.

export type HelpEntry = {
  slug: string;
  title: string;
  answer: string;
  topic: string;
  place: string;
  /** Other words for the same thing: "till", "void", "86". */
  words: string;
  text: string;
};

/** Words that say nothing about what somebody looks for. */
const SMALL = new Set(
  "a an and are at be by can cannot could do does doesnt for from get have how i if in is it its me my not of on or our please should so that the their them there this to up use using was we what when where which why will with you your".split(
    " ",
  ),
);

const split = (text: string) =>
  text
    .toLowerCase()
    .replaceAll(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** What was typed, as the words to look for. */
export function wordsIn(typed: string): string[] {
  const all = split(typed);
  const telling = all.filter((word) => !SMALL.has(word));
  return [...new Set(telling.length > 0 ? telling : all)];
}

/** "refunds" and "refund", "tables" and "table". */
const single = (word: string) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;

/** True when one letter is wrong, missing, too many or changed places. */
export function nearly(one: string, other: string): boolean {
  if (one === other) return true;
  const [short, long] =
    one.length <= other.length ? [one, other] : [other, one];
  if (long.length - short.length > 1) return false;
  let at = 0;
  while (at < short.length && short[at] === long[at]) at += 1;
  if (short.length < long.length) return short.slice(at) === long.slice(at + 1);
  return (
    short.slice(at + 1) === long.slice(at + 1) ||
    (short[at] === long[at + 1] &&
      short[at + 1] === long[at] &&
      short.slice(at + 2) === long.slice(at + 2))
  );
}

/** How well a word fits one of a text's words: 1 is the word itself, 0 is not at all. */
function matching(word: string, texts: string[]): number {
  let best = 0;
  for (const text of texts) {
    if (text === word || single(text) === single(word)) return 1;
    if (word.length > 1 && text.startsWith(word)) best = Math.max(best, 0.7);
    else if (word.length > 4 && nearly(word, text)) best = Math.max(best, 0.5);
  }
  return best;
}

type Ready = { entry: HelpEntry; fields: [texts: string[], weight: number][] };

/** The entries with their words taken apart, once for all searches. */
export const prepare = (entries: HelpEntry[]): Ready[] =>
  entries.map((entry) => ({
    entry,
    fields: [
      [split(entry.title), 10],
      [split(entry.words), 7],
      [split(`${entry.topic} ${entry.place}`), 3],
      [split(entry.answer), 3],
      [split(entry.text), 1],
    ],
  }));

/** The articles that fit, the best first. */
export function search(ready: Ready[], typed: string, most = 12): HelpEntry[] {
  const words = wordsIn(typed);
  if (words.length === 0) return [];
  const found = ready.map(({ entry, fields }) => {
    const scores = words.map((word) =>
      Math.max(
        ...fields.map(([texts, weight]) => matching(word, texts) * weight),
      ),
    );
    return {
      entry,
      has: scores.filter((score) => score > 0).length,
      score: scores.reduce((sum, score) => sum + score, 0),
    };
  });
  const best = Math.max(0, ...found.map(({ has }) => has));
  if (best === 0) return [];
  return found
    .filter(({ has }) => has === best)
    .sort((one, other) => other.score - one.score)
    .slice(0, most)
    .map(({ entry }) => entry);
}
