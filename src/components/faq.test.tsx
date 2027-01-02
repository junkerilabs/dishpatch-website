import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HOME_FAQ } from "@/content/home-faq";
import { ClosingCall } from "./closing-call";
import { Faq } from "./faq";
import { GettingLive } from "./home/getting-live";
import { Questions } from "./home/questions";

const items = [
  { id: "faq-one", question: "First question?", answer: "First answer." },
  { id: "faq-two", question: "Second question?", answer: "Second answer." },
];

afterEach(() => {
  window.location.hash = "";
});

describe("Faq", () => {
  it("is a list of closed <details>, each with its question as the button and its answer in the page", () => {
    const { container } = render(<Faq items={items} />);
    const questions = [...container.querySelectorAll("details")];
    expect(questions).toHaveLength(2);
    for (const [index, question] of questions.entries()) {
      expect(question.open).toBe(false);
      expect(question.firstElementChild?.tagName).toBe("SUMMARY");
      expect(question.querySelector("summary")).toHaveTextContent(
        items[index].question,
      );
      expect(question).toHaveTextContent(items[index].answer);
    }
  });

  it("can open the first question from the start", () => {
    const { container } = render(<Faq items={items} openFirst />);
    const [first, second] = container.querySelectorAll("details");
    expect(first.open).toBe(true);
    expect(second.open).toBe(false);
  });

  it("gives each question its own link", () => {
    const { container } = render(<Faq items={items} />);
    expect(container.querySelector("#faq-two")?.tagName).toBe("DETAILS");
    const links = screen.getAllByRole("link", {
      name: "Link to this question",
      hidden: true,
    });
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#faq-one",
      "#faq-two",
    ]);
  });

  it("leaves the questions closed when the address cannot be read", () => {
    window.location.hash = "#50%";
    const { container } = render(<Faq items={items} />);
    for (const question of container.querySelectorAll("details"))
      expect(question.open).toBe(false);
  });

  it("opens the question the address points at, on load and when the address changes", () => {
    window.location.hash = "#faq-two";
    const { container } = render(<Faq items={items} />);
    const [first, second] = container.querySelectorAll("details");
    expect(second.open).toBe(true);
    expect(first.open).toBe(false);

    window.location.hash = "#faq-one";
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(first.open).toBe(true);
  });

  it("ignores an address that points at something else", () => {
    window.location.hash = "#nothing-here";
    const { container } = render(<Faq items={items} />);
    expect([...container.querySelectorAll("details")].some((d) => d.open)).toBe(
      false,
    );
  });

  it("marks the questions up for search engines", () => {
    const { container } = render(<Faq items={items} />);
    expect(
      container.querySelector('[itemtype="https://schema.org/FAQPage"]'),
    ).not.toBeNull();
    const questions = container.querySelectorAll(
      '[itemprop="mainEntity"][itemtype="https://schema.org/Question"]',
    );
    expect(questions).toHaveLength(2);
    expect(questions[0].querySelector('[itemprop="name"]')).toHaveTextContent(
      "First question?",
    );
    expect(
      questions[0].querySelector(
        '[itemprop="acceptedAnswer"][itemtype="https://schema.org/Answer"] [itemprop="text"]',
      ),
    ).toHaveTextContent("First answer.");
  });
});

describe("the home page's questions", () => {
  it("has seven questions with ids that are unique and start with faq-", () => {
    expect(HOME_FAQ).toHaveLength(7);
    const ids = HOME_FAQ.map((item) => item.id);
    expect(new Set(ids).size).toBe(7);
    for (const id of ids) expect(id).toMatch(/^faq-[a-z-]+$/);
  });

  it("says the platform connects the domain, not that the owner adds it in the admin", () => {
    const domain = HOME_FAQ.find((item) => item.id === "faq-own-domain");
    expect(domain?.answer).toBe(
      "Yes. We connect your domain with you: you add one TXT record at your domain provider, and the site moves to your domain once the record is found.",
    );
    expect(HOME_FAQ.map((item) => item.answer).join(" ")).not.toMatch(
      /add the domain in the admin/i,
    );
  });

  it("links to Book a demo only when that page exists", () => {
    const { unmount } = render(<Questions demoHref={null} />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Questions owners ask" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Book a demo" })).toBeNull();
    unmount();
    render(<Questions demoHref="/demo" />);
    expect(screen.getByRole("link", { name: "Book a demo" })).toHaveAttribute(
      "href",
      "/demo",
    );
  });
});

describe("GettingLive", () => {
  it("has four steps and no links to admin screens", () => {
    render(<GettingLive demoHref={null} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual([
      "Add your menu",
      "Connect payouts",
      "Check your website",
      "Set hours and switch on",
    ]);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("links to Book a demo when that page exists", () => {
    render(<GettingLive demoHref="/demo" />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName("Reach out to get set up");
    expect(links[0]).toHaveAttribute("href", "/demo");
  });
});

describe("ClosingCall", () => {
  it("shows the heading, the text and both buttons when their pages exist", () => {
    render(
      <ClosingCall
        title="See it running before you decide"
        text="A call."
        demoHref="/demo"
        secondary={{ label: "See pricing", href: "/pricing" }}
      />,
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "See it running before you decide",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book a demo" })).toHaveClass(
      "btn-p",
      "btn-lg",
    );
    expect(screen.getByRole("link", { name: "See pricing" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });

  it("shows no button for a page that does not exist", () => {
    render(
      <ClosingCall title="T" text="A call." demoHref={null} secondary={null} />,
    );
    expect(screen.queryByRole("link")).toBeNull();
  });
});
