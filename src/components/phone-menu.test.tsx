import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PhoneMenu } from "./phone-menu";

const links = [
  { label: "Product", href: "/#product" },
  { label: "Pricing", href: "/pricing" },
];

function setup() {
  render(
    <>
      <PhoneMenu links={links} />
      <button type="button">Outside</button>
    </>,
  );
  const button = screen.getByLabelText("Menu");
  const menu = button.closest("details") as HTMLDetailsElement;
  return { button, menu };
}

describe("PhoneMenu", () => {
  it("is closed at first and holds every link without script", () => {
    const { menu } = setup();
    expect(menu.open).toBe(false);
    const nav = within(menu).getByRole("navigation", {
      name: "Main, phone",
      hidden: true,
    });
    expect(
      within(nav)
        .getAllByRole("link", { hidden: true })
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/#product", "/pricing"]);
  });

  it("closes on Escape and puts focus back on the menu button", async () => {
    const user = userEvent.setup();
    const { button, menu } = setup();
    menu.open = true;
    screen.getByRole("link", { name: "Pricing" }).focus();
    await user.keyboard("{Escape}");
    expect(menu.open).toBe(false);
    expect(button).toHaveFocus();
  });

  it("leaves focus alone when Escape is pressed with the menu closed", async () => {
    const user = userEvent.setup();
    const { button } = setup();
    screen.getByRole("button", { name: "Outside" }).focus();
    await user.keyboard("{Escape}");
    expect(button).not.toHaveFocus();
  });

  it("closes when a link is chosen", () => {
    const { menu } = setup();
    menu.open = true;
    fireEvent.click(screen.getByRole("link", { name: "Product" }));
    expect(menu.open).toBe(false);
  });

  it("closes when the page outside it is tapped, and stays open for taps inside", () => {
    const { menu } = setup();
    menu.open = true;
    fireEvent.pointerDown(screen.getByRole("link", { name: "Product" }));
    expect(menu.open).toBe(true);
    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }));
    expect(menu.open).toBe(false);
  });
});
