import { describe, expect, it } from "vitest";
import { isSentence, sentencesIn, sentencesOn, textBlocks } from "./sentences";

function page(html: string) {
  const root = document.createElement("div");
  root.innerHTML = html;
  return root;
}

describe("textBlocks", () => {
  it("keeps a sentence whole across a link or bold text", () => {
    expect(
      textBlocks(
        page(
          '<p>Read <a href="/x">the <strong>whole</strong> page</a> first.</p>',
        ),
      ),
    ).toEqual(["Read the whole page first."]);
  });

  it("separates a label from the text beside it", () => {
    expect(
      textBlocks(
        page("<li><span>Ordering</span><span>Pickup and delivery.</span></li>"),
      ),
    ).toEqual(["Ordering", "Pickup and delivery."]);
  });

  it("leaves out what is never shown or read out", () => {
    expect(
      textBlocks(
        page(
          '<p>Seen</p><p hidden>Unseen</p><span aria-hidden="true">01</span><script>var a</script>',
        ),
      ),
    ).toEqual(["Seen"]);
  });
});

describe("textBlocks and <noscript>", () => {
  it("reads what a browser with script off would show", () => {
    expect(
      textBlocks(
        page("<p>Loading…</p><noscript><p>Needs script.</p></noscript>"),
      ),
    ).toEqual(["Loading…", "Needs script."]);
  });
});

describe("sentencesIn", () => {
  it("splits where one sentence ends and the next begins", () => {
    expect(sentencesIn("We build it. You run it. $99 once.")).toEqual([
      "We build it.",
      "You run it.",
      "$99 once.",
    ]);
  });

  it("does not split inside a price", () => {
    expect(sentencesIn("It costs $1.00 per order.")).toEqual([
      "It costs $1.00 per order.",
    ]);
  });
});

describe("sentencesOn", () => {
  it("lists each sentence once", () => {
    expect(
      sentencesOn(page("<p>One is here. Two is here.</p><p>One is here.</p>")),
    ).toEqual(["One is here.", "Two is here."]);
  });
});

describe("isSentence", () => {
  it.each([
    "No account needed.",
    "Pickup and delivery, with zones",
    "Does that work?",
  ])("counts %s", (text) => expect(isSentence(text)).toBe(true));
  it.each(["Sold out", "$149.00", "No.", "Book a demo"])(
    "does not count %s",
    (text) => expect(isSentence(text)).toBe(false),
  );
});
