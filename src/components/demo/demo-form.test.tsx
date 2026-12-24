import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { BookingDay, BookingRequest, BookingResult } from "@/lib/booking";
import { DemoForm } from "./demo-form";

const DAYS: BookingDay[] = [
  {
    date: "2026-12-28",
    label: "Mon, Dec 28",
    slots: [
      {
        time: "09:30",
        label: "9:30 am",
        start: "2026-12-28T14:30:00.000Z",
        taken: false,
      },
      {
        time: "10:00",
        label: "10:00 am",
        start: "2026-12-28T15:00:00.000Z",
        taken: true,
      },
      {
        time: "14:00",
        label: "2:00 pm",
        start: "2026-12-28T19:00:00.000Z",
        taken: false,
      },
    ],
  },
  {
    date: "2026-12-29",
    label: "Tue, Dec 29",
    slots: [
      {
        time: "09:30",
        label: "9:30 am",
        start: "2026-12-29T14:30:00.000Z",
        taken: true,
      },
      {
        time: "14:00",
        label: "2:00 pm",
        start: "2026-12-29T19:00:00.000Z",
        taken: false,
      },
    ],
  },
];

function setup(
  options: { open?: boolean; days?: BookingDay[]; result?: BookingResult } = {},
) {
  const submit = vi.fn<(request: BookingRequest) => Promise<BookingResult>>(
    async (request) => options.result ?? { ok: true, start: request.start },
  );
  const onBooked = vi.fn();
  const loadDays = async () => options.days ?? DAYS;
  const user = userEvent.setup();
  render(
    <DemoForm
      open={options.open ?? true}
      loadDays={loadDays}
      submit={submit}
      onBooked={onBooked}
    />,
  );
  return { submit, onBooked, user };
}

async function fillDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Your name"), "Asha Gurung");
  await user.type(screen.getByLabelText("Restaurant name"), "Namche Kitchen");
  await user.type(screen.getByLabelText("Email"), "asha@example.com");
  await user.type(screen.getByLabelText("Mobile number"), "(555) 010-0199");
}

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("DemoForm: the fields", () => {
  it("asks for name, restaurant, email, mobile, locations, how they take orders today and the plan in mind", async () => {
    setup();
    expect(screen.getByLabelText("Your name")).toHaveAttribute(
      "autocomplete",
      "name",
    );
    expect(screen.getByLabelText("Restaurant name")).toHaveAttribute(
      "autocomplete",
      "organization",
    );
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "autocomplete",
      "email",
    );
    expect(screen.getByLabelText("Mobile number")).toHaveAttribute(
      "type",
      "tel",
    );
    const options = (label: string) =>
      within(screen.getByLabelText(label))
        .getAllByRole("option")
        .map((option) => option.textContent);
    expect(options("Locations")).toEqual([
      "One",
      "Two",
      "Three to five",
      "More than five",
    ]);
    expect(options("Online orders today")).toEqual([
      "We do not take them yet",
      "Marketplace apps only",
      "Our own website",
      "Both",
    ]);
    expect(options("Plan you have in mind")).toEqual([
      "Not sure yet",
      "Pay per order",
      "Monthly",
      "Annual",
    ]);
    await screen.findByRole("group", { name: "Day" });
  });

  it("does not tick the product news box beforehand", async () => {
    setup();
    expect(
      screen.getByRole("checkbox", {
        name: "Also send me occasional product news by email.",
      }),
    ).not.toBeChecked();
    await screen.findByRole("group", { name: "Day" });
  });

  it("leaves the plan on “Not sure yet” when the owner did not come from a plan box", async () => {
    setup();
    await screen.findByRole("group", { name: "Day" });
    expect(screen.getByLabelText("Plan you have in mind")).toHaveValue(
      "Not sure yet",
    );
  });

  it.each([
    ["?plan=pay-per-order", "Pay per order"],
    ["?plan=monthly", "Monthly"],
    ["?plan=annual", "Annual"],
    ["?plan=something-else", "Not sure yet"],
  ])("fills in the plan from the address %s", async (search, plan) => {
    window.history.replaceState(null, "", `/demo${search}`);
    setup();
    await waitFor(() =>
      expect(screen.getByLabelText("Plan you have in mind")).toHaveValue(plan),
    );
  });
});

describe("DemoForm: days and times", () => {
  it("shows the days from the one function, with the time zone", async () => {
    setup();
    const days = await screen.findByRole("group", { name: "Day" });
    expect(
      within(days)
        .getAllByRole("radio")
        .map((radio) => (radio as HTMLInputElement).labels?.[0].textContent),
    ).toEqual(["Mon, Dec 28", "Tue, Dec 29"]);
    expect(
      screen.getByRole("heading", { name: /Pick a time/ }),
    ).toHaveTextContent("Eastern time");
  });

  it("shows a day's times once the day is picked, and a taken time cannot be picked", async () => {
    const { user } = setup();
    await user.click(await screen.findByRole("radio", { name: "Mon, Dec 28" }));
    const times = screen.getByRole("group", { name: "Time" });
    expect(within(times).getAllByRole("radio")).toHaveLength(3);
    const taken = within(times).getByRole("radio", {
      name: /^10:00 am\s*\(taken\)$/,
    });
    expect(taken).toBeDisabled();
    await user.click(taken);
    expect(taken).not.toBeChecked();
    const free = within(times).getByRole("radio", { name: "2:00 pm" });
    await user.click(free);
    expect(free).toBeChecked();
  });

  it("drops the chosen time when the day changes", async () => {
    const { user } = setup();
    await user.click(await screen.findByRole("radio", { name: "Mon, Dec 28" }));
    await user.click(screen.getByRole("radio", { name: "9:30 am" }));
    await user.click(screen.getByRole("radio", { name: "Tue, Dec 29" }));
    const times = within(
      screen.getByRole("group", { name: "Time" }),
    ).getAllByRole("radio");
    expect(times).toHaveLength(2);
    await waitFor(() =>
      expect(times.some((time) => (time as HTMLInputElement).checked)).toBe(
        false,
      ),
    );
  });

  it("says times will show later when there are none to offer", async () => {
    setup({ days: [] });
    expect(
      await screen.findByText(
        "Days and times will show here when online booking opens.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Day" })).toBeNull();
  });
});

describe("DemoForm: errors", () => {
  it("puts a clear error on each empty field and moves focus to the first one", async () => {
    const { user, submit } = setup();
    await screen.findByRole("group", { name: "Day" });
    await user.click(screen.getByRole("button", { name: "Book the call" }));

    const expectError = (label: string, message: string) => {
      const input = screen.getByLabelText(label);
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription(message);
    };
    await waitFor(() => expectError("Your name", "Enter your name."));
    expectError("Restaurant name", "Enter your restaurant’s name.");
    expectError("Email", "Enter an email address, like name@example.com.");
    expectError("Mobile number", "Enter a mobile number we can reach you on.");
    expect(
      screen.getByRole("group", { name: "Day" }),
    ).toHaveAccessibleDescription("Pick a day.");
    expect(
      screen.getByRole("group", { name: "Time" }),
    ).toHaveAccessibleDescription("Pick a time.");
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(submit).not.toHaveBeenCalled();
  });

  it("moves focus to the first field that is wrong, not always the first field", async () => {
    const { user } = setup();
    await screen.findByRole("group", { name: "Day" });
    await user.type(screen.getByLabelText("Your name"), "Asha Gurung");
    await user.type(screen.getByLabelText("Restaurant name"), "Namche Kitchen");
    await user.type(screen.getByLabelText("Email"), "asha@");
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    const email = screen.getByLabelText("Email");
    await waitFor(() => expect(email).toHaveFocus());
    expect(email).toHaveAccessibleDescription(
      "Enter an email address, like name@example.com.",
    );
    expect(screen.getByLabelText("Your name")).not.toHaveAttribute(
      "aria-invalid",
    );
  });

  it.each(["12345", "call me", "555-CALL-NOW"])(
    "rejects the mobile number “%s”",
    async (mobile) => {
      const { user } = setup();
      await screen.findByRole("group", { name: "Day" });
      await user.type(screen.getByLabelText("Mobile number"), mobile);
      await user.click(screen.getByRole("button", { name: "Book the call" }));
      await waitFor(() =>
        expect(
          screen.getByLabelText("Mobile number"),
        ).toHaveAccessibleDescription(
          "Enter a mobile number we can reach you on.",
        ),
      );
    },
  );

  it("moves focus to the day when only the day and time are missing", async () => {
    const { user, submit } = setup();
    await screen.findByRole("group", { name: "Day" });
    await fillDetails(user);
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    await waitFor(() =>
      expect(screen.getByRole("radio", { name: "Mon, Dec 28" })).toHaveFocus(),
    );
    expect(submit).not.toHaveBeenCalled();
  });

  it("clears an error once the field is put right and the form sent again", async () => {
    const { user } = setup();
    await screen.findByRole("group", { name: "Day" });
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    const name = screen.getByLabelText("Your name");
    await waitFor(() => expect(name).toHaveAttribute("aria-invalid", "true"));
    await user.type(name, "Asha Gurung");
    await waitFor(() => expect(name).not.toHaveAttribute("aria-invalid"));
  });
});

describe("DemoForm: sending", () => {
  it("sends exactly what was entered through the one submit function, then shows the booked time", async () => {
    const { user, submit, onBooked } = setup();
    await screen.findByRole("group", { name: "Day" });
    await fillDetails(user);
    await user.selectOptions(screen.getByLabelText("Locations"), "Two");
    await user.selectOptions(
      screen.getByLabelText("Online orders today"),
      "Marketplace apps only",
    );
    await user.selectOptions(
      screen.getByLabelText("Plan you have in mind"),
      "Annual",
    );
    await user.click(screen.getByRole("radio", { name: "Tue, Dec 29" }));
    await user.click(screen.getByRole("radio", { name: "2:00 pm" }));
    await user.click(screen.getByRole("button", { name: "Book the call" }));

    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(submit).toHaveBeenCalledWith({
      name: "Asha Gurung",
      restaurant: "Namche Kitchen",
      email: "asha@example.com",
      mobile: "(555) 010-0199",
      locations: "Two",
      ordersToday: "Marketplace apps only",
      plan: "Annual",
      start: "2026-12-29T19:00:00.000Z",
      productNews: false,
    });
    expect(await screen.findByRole("status")).toHaveTextContent(
      "BookedTuesday, December 29 at 2:00 pm Eastern",
    );
    expect(onBooked).toHaveBeenCalledWith("2026-12-29T19:00:00.000Z");
  });

  it("sends the product news choice only when the owner ticks it", async () => {
    const { user, submit } = setup();
    await screen.findByRole("group", { name: "Day" });
    await fillDetails(user);
    await user.click(screen.getByRole("checkbox", { name: /product news/ }));
    await user.click(screen.getByRole("radio", { name: "Mon, Dec 28" }));
    await user.click(screen.getByRole("radio", { name: "9:30 am" }));
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(submit.mock.calls[0][0].productNews).toBe(true);
  });

  it("says so when the time was taken in the meantime, and keeps the form", async () => {
    const { user } = setup({ result: { ok: false, reason: "slot-taken" } });
    await screen.findByRole("group", { name: "Day" });
    await fillDetails(user);
    await user.click(screen.getByRole("radio", { name: "Mon, Dec 28" }));
    await user.click(screen.getByRole("radio", { name: "9:30 am" }));
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "That time has just been taken. Pick another time.",
    );
    expect(screen.getByLabelText("Your name")).toHaveValue("Asha Gurung");
  });

  it("says the booking was not sent when the submit is not connected", async () => {
    const { user } = setup({ result: { ok: false, reason: "not-connected" } });
    await screen.findByRole("group", { name: "Day" });
    await fillDetails(user);
    await user.click(screen.getByRole("radio", { name: "Mon, Dec 28" }));
    await user.click(screen.getByRole("radio", { name: "9:30 am" }));
    await user.click(screen.getByRole("button", { name: "Book the call" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Online booking is not open yet, so this was not sent.",
    );
  });
});

describe("DemoForm: outside local development", () => {
  it("switches the button off and says bookings open soon", async () => {
    const { user, submit } = setup({ open: false, days: [] });
    const button = screen.getByRole("button", { name: "Book the call" });
    expect(button).toBeDisabled();
    expect(screen.getByRole("note")).toHaveTextContent(
      "Online booking opens soon. This form cannot send a booking yet.",
    );
    await fillDetails(user);
    await user.click(button);
    await user.type(screen.getByLabelText("Your name"), "{Enter}");
    expect(submit).not.toHaveBeenCalled();
    await screen.findByText(
      "Days and times will show here when online booking opens.",
    );
  });

  it("is switched off by default: a plain <DemoForm /> cannot send", async () => {
    render(<DemoForm />);
    expect(
      screen.getByRole("button", { name: "Book the call" }),
    ).toBeDisabled();
    expect(screen.getByRole("note")).toBeInTheDocument();
    await screen.findByText(
      "Days and times will show here when online booking opens.",
    );
  });

  it("shows no such note in local development", async () => {
    setup({ open: true });
    await screen.findByRole("group", { name: "Day" });
    expect(screen.queryByRole("note")).toBeNull();
    expect(screen.getByRole("button", { name: "Book the call" })).toBeEnabled();
  });
});
