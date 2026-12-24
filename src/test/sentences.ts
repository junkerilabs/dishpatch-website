// Reads a rendered page the way a reader does: as sentences.
// Used by the claims test to make sure each sentence on the site is accounted for.

/** Tags that sit inside a sentence without ending it. */
const INLINE = new Set(["STRONG", "EM", "B", "I", "A", "S", "ABBR", "SMALL"]);

/** Text that is on the page but is never shown or read out. */
const UNSEEN = "script, style, template, [hidden], [aria-hidden='true']";

function blockOf(node: Node): Element | null {
  let parent = node.parentElement;
  while (parent && INLINE.has(parent.tagName)) parent = parent.parentElement;
  return parent;
}

/**
 * A copy of the page as a browser with script off shows it: what is inside
 * each <noscript> becomes part of the page. The test's own parser keeps it as
 * plain text otherwise, tags and all.
 */
function withNoscriptShown(root: Element): Element {
  const copy = root.cloneNode(true) as Element;
  for (const noscript of copy.querySelectorAll("noscript")) {
    const shown = copy.ownerDocument.createElement("div");
    shown.innerHTML = noscript.textContent ?? "";
    noscript.replaceWith(shown);
  }
  return copy;
}

/** Each run of text between two block boundaries, in page order. */
export function textBlocks(page: Element): string[] {
  const root = withNoscriptShown(page);
  const blocks: string[] = [];
  let current: Element | null = null;
  const walker = root.ownerDocument.createTreeWalker(root, 4);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement?.closest(UNSEEN)) continue;
    const block = blockOf(node);
    if (block === current && blocks.length > 0)
      blocks[blocks.length - 1] += node.textContent ?? "";
    else blocks.push(node.textContent ?? "");
    current = block;
  }
  return blocks.map((text) => text.replace(/\s+/g, " ").trim()).filter(Boolean);
}

/** A block split where one sentence ends and the next begins. */
export const sentencesIn = (block: string) =>
  block.split(/(?<=[.?!…])\s+(?=[A-Z0-9$“])/).map((part) => part.trim());

/** Every different sentence on a rendered page. */
export function sentencesOn(root: Element): string[] {
  return [...new Set(textBlocks(root).flatMap(sentencesIn))];
}

/**
 * A sentence, as opposed to a label such as "Sold out", a figure such as
 * "$149.00" or a one-word answer. Four words or more, or shorter with a full stop.
 */
export function isSentence(text: string): boolean {
  const words = text.split(" ").length;
  return words >= 4 || (words >= 2 && /[.?!]$/.test(text));
}
