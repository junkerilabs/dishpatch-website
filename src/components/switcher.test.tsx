import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Panel, Pick, Switcher } from "./switcher";

function Example() {
  return (
    <Switcher>
      <Pick
        name="screen"
        legend="Show me"
        options={["Menu", "Reports", "Payments"]}
        defaultIndex={1}
      />
      <Panel a={0}>The menu editor</Panel>
      <Panel a={1}>The reports screen</Panel>
      <Panel a={2}>The payments screen</Panel>
    </Switcher>
  );
}

describe("Switcher", () => {
  it("is a named group of radio buttons with the default one on", () => {
    render(<Example />);
    const group = screen.getByRole("group", { name: "Show me" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Reports" })).toBeChecked();
  });

  it("keeps every panel in the page, so it reads without script", () => {
    render(<Example />);
    for (const text of [
      "The menu editor",
      "The reports screen",
      "The payments screen",
    ])
      expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText("The payments screen")).toHaveAttribute(
      "data-a",
      "2",
    );
  });

  it("changes with a click", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("radio", { name: "Payments" }));
    expect(screen.getByRole("radio", { name: "Payments" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Reports" })).not.toBeChecked();
  });

  it("changes with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    expect(screen.getByRole("radio", { name: "Reports" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Payments" })).toBeChecked();
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "Menu" })).toBeChecked();
  });

  it("marks which group a choice belongs to, for two switchers that decide together", () => {
    render(
      <Switcher>
        <Pick name="rate" legend="Commission" options={["15%", "25%"]} />
        <Pick name="ads" legend="Ads" options={["None", "5%"]} group="b" />
        <Panel a={1} b={0}>
          25% and none
        </Panel>
      </Switcher>,
    );
    expect(screen.getByRole("radio", { name: "25%" })).toHaveAttribute(
      "data-group",
      "a",
    );
    expect(screen.getByRole("radio", { name: "5%" })).toHaveAttribute(
      "data-group",
      "b",
    );
    const panel = screen.getByText("25% and none");
    expect(panel).toHaveAttribute("data-a", "1");
    expect(panel).toHaveAttribute("data-b", "0");
  });
});
