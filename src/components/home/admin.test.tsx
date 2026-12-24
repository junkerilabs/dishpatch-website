import { existsSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SHOT_WIDTHS } from "@/lib/image-loader";
import { ADMIN_SCREENS, AdminScreens } from "./admin-screens";
import { LiveOrders } from "./live-orders";
import { Rewards } from "./rewards";

describe("LiveOrders", () => {
  it("shows the heading, the real screenshot and three numbered points", () => {
    render(<LiveOrders />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Every order in one list",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(
      /^The live orders list/,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("lets the keyboard into the screenshot box through a link that opens the picture itself", () => {
    render(<LiveOrders />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/shots/admin-orders-1280.webp");
    expect(link).toHaveAccessibleName(/Opens the picture on its own\.$/);
  });

  it("has no link to an admin the owner cannot open yet", () => {
    render(<LiveOrders />);
    expect(screen.queryByText(/open live orders/i)).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});

describe("Rewards", () => {
  it("shows the heading, four points and the real screenshot, with no link", () => {
    render(<Rewards />);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Rewards and promo codes that bring guests back",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      /^The rewards and promos screen/,
    );
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("AdminScreens", () => {
  it("offers Menu, Reports and Payments and opens on Menu", () => {
    render(<AdminScreens />);
    const group = screen.getByRole("group", { name: "Show me" });
    expect(
      within(group)
        .getAllByRole("radio")
        .map((radio) => (radio as HTMLInputElement).labels?.[0].textContent),
    ).toEqual(["Menu", "Reports", "Payments"]);
    expect(screen.getByRole("radio", { name: "Menu" })).toBeChecked();
  });

  it("pairs each choice with its own picture and text, all in the page without script", () => {
    render(<AdminScreens />);
    ADMIN_SCREENS.forEach((item, index) => {
      const picture = screen.getByRole("img", { name: item.alt });
      const text = screen.getByText(item.text);
      expect(picture.closest("[data-a]")).toHaveAttribute(
        "data-a",
        String(index),
      );
      expect(text.closest("[data-a]")).toHaveAttribute("data-a", String(index));
      expect(picture).toHaveAttribute("loading", "lazy");
    });
  });

  it("changes with the keyboard", async () => {
    const user = userEvent.setup();
    render(<AdminScreens />);
    await user.tab();
    expect(screen.getByRole("radio", { name: "Menu" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Reports" })).toBeChecked();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Payments" })).toBeChecked();
  });

  it("has no link to an admin screen", () => {
    render(<AdminScreens />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("product pictures", () => {
  it("are real screenshot files, saved in every width the site serves", () => {
    const files = [
      "admin-orders",
      "admin-promos",
      ...ADMIN_SCREENS.map((item) => item.file.replace(".webp", "")),
    ];
    for (const file of files)
      for (const width of SHOT_WIDTHS)
        expect(
          existsSync(`public/shots/${file}-${width}.webp`),
          `${file}-${width}.webp`,
        ).toBe(true);
  });
});
