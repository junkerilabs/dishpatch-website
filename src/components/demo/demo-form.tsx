"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { buttonClass } from "@/components/button";
import {
  ORDERS_TODAY_CHOICES,
  PLAN_UNSURE,
  planFromAddress,
} from "@/content/demo-form";
import {
  BOOKING_TIME_ZONE_NAME,
  BOOKINGS_OPEN,
  type BookingDay,
  type BookingRequest,
  type BookingResult,
  describeStart,
  getAvailability,
  submitBooking,
} from "@/lib/booking";

/** The most characters each box takes. An email address has at most 254. */
const MOST = { name: 100, restaurant: 150, email: 254, mobile: 40 } as const;

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(MOST.name),
  restaurant: z
    .string()
    .trim()
    .min(1, "Enter your restaurant’s name.")
    .max(MOST.restaurant),
  email: z
    .email("Enter an email address, like name@example.com.")
    .max(MOST.email),
  mobile: z
    .string()
    .trim()
    .max(MOST.mobile)
    .refine(
      (value) =>
        value === "" ||
        (value.replace(/\D/g, "").length >= 7 && /^[\d\s()+.-]+$/.test(value)),
      "Enter a mobile number we can reach you on, or leave it empty.",
    ),
  ordersToday: z.enum(ORDERS_TODAY_CHOICES),
  plan: z.string(),
  day: z.string({ error: "Pick a day." }).min(1, "Pick a day."),
  start: z.string({ error: "Pick a time." }).min(1, "Pick a time."),
});
type Values = z.infer<typeof schema>;

type DemoFormProps = {
  /** Whether a booking can be made. Off outside local development. */
  open?: boolean;
  /** The one function that reads the days and times on offer. */
  loadDays?: () => Promise<BookingDay[]>;
  /** The one function that sends a booking. */
  submit?: (request: BookingRequest) => Promise<BookingResult>;
  /** Called with the booked time once a booking is accepted. */
  onBooked?: (start: string) => void;
};

/** The "Book a demo" form with its day and time picker. */
export function DemoForm({
  open = BOOKINGS_OPEN,
  loadDays = getAvailability,
  submit = submitBooking,
  onBooked,
}: DemoFormProps) {
  const id = useId();
  const [days, setDays] = useState<BookingDay[] | null>(null);
  const [booked, setBooked] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      restaurant: "",
      email: "",
      mobile: "",
      ordersToday: ORDERS_TODAY_CHOICES[0],
      plan: PLAN_UNSURE,
      day: "",
      start: "",
    },
    shouldFocusError: true,
  });

  // The plan whose button the owner pressed goes along with the booking. It is
  // not asked: the form keeps to what the call needs.
  useEffect(() => {
    setValue("plan", planFromAddress(window.location.search));
  }, [setValue]);

  useEffect(() => {
    let current = true;
    loadDays().then((loaded) => {
      if (current) setDays(loaded);
    });
    return () => {
      current = false;
    };
  }, [loadDays]);

  const chosenDay = watch("day");
  const chosenStart = watch("start");
  const slots = days?.find((day) => day.date === chosenDay)?.slots ?? [];

  // A time chosen on one day does not carry over to another day.
  useEffect(() => {
    if (
      chosenStart &&
      !slots.some((slot) => slot.start === chosenStart && !slot.taken)
    )
      setValue("start", "");
  }, [chosenStart, slots, setValue]);

  const onSubmit = handleSubmit(async ({ day: _day, ...values }) => {
    setFailure(null);
    const result = await submit(values);
    if (result.ok) {
      setBooked(result.start);
      onBooked?.(result.start);
    } else if (result.reason === "slot-taken") {
      setFailure("That time has just been taken. Pick another time.");
    } else {
      setFailure("Online booking is not open yet, so this was not sent.");
    }
  });

  const field = (name: keyof Values) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const problem = (name: keyof Values) =>
    errors[name] && (
      <span id={`${id}-${name}-error`} className="err">
        {errors[name]?.message}
      </span>
    );
  // The error sits beside its field, outside the label, so it is read once: as
  // the field's description.
  const text = (
    name: "name" | "restaurant" | "email" | "mobile",
    label: string,
    type: string,
    autoComplete: string,
  ) => (
    <div className="lb">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      <input
        id={`${id}-${name}`}
        className="in"
        type={type}
        autoComplete={autoComplete}
        maxLength={MOST[name]}
        {...register(name)}
        {...field(name)}
      />
      {problem(name)}
    </div>
  );
  const choice = (
    name: "ordersToday",
    label: string,
    choices: readonly string[],
  ) => (
    <div className="lb">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      <select id={`${id}-${name}`} className="in" {...register(name)}>
        {choices.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </div>
  );
  const pair =
    "grid grid-cols-[repeat(auto-fit,minmax(min(12.5rem,100%),1fr))] gap-[0.875rem]";

  if (booked)
    return (
      <div
        className="grid min-w-0 flex-[1.1_1_26.25rem] gap-3 rounded-lg border border-line bg-card p-[clamp(1.125rem,2.8vw,2rem)]"
        role="status"
      >
        <p className="font-bold text-oktx">Booked</p>
        <p className="d text-[clamp(1.5rem,2.6vw,2rem)]">
          {describeStart(booked)}
        </p>
      </div>
    );

  return (
    <form
      aria-label="Book a demo"
      noValidate
      onSubmit={onSubmit}
      className="grid min-w-0 flex-[1.1_1_26.25rem] gap-4 rounded-lg border border-line bg-card p-[clamp(1.125rem,2.8vw,2rem)]"
    >
      {!open && (
        <p
          role="note"
          className="rounded-md bg-soft p-3 text-[1rem] font-semibold"
        >
          Online booking opens soon. This form cannot send a booking yet.
        </p>
      )}
      <h2 className="text-[1.25rem] font-bold">Your details</h2>
      <div className={pair}>
        {text("name", "Your name", "text", "name")}
        {text("restaurant", "Restaurant name", "text", "organization")}
      </div>
      <div className={pair}>
        {text("email", "Email", "email", "email")}
        {text("mobile", "Mobile number (optional)", "tel", "tel")}
      </div>
      {choice("ordersToday", "Online orders today", ORDERS_TODAY_CHOICES)}

      <h2 className="mt-[0.375rem] border-t border-line pt-4 text-[1.25rem] font-bold">
        Pick a time{" "}
        <span className="text-[0.9375rem] font-medium text-mut">
          · {BOOKING_TIME_ZONE_NAME} time
        </span>
      </h2>
      {days === null && (
        <div className="times-wait">
          <p className="script-only text-mut">Loading the days and times…</p>
          {/* With script switched off the times can never load, so say so. */}
          <noscript>
            <p className="no-script text-ink2">
              Picking a time needs scripts switched on in your browser.
            </p>
          </noscript>
        </div>
      )}
      {days !== null && days.length === 0 && (
        <p className="text-ink2">
          Days and times will show here when online booking opens.
        </p>
      )}
      {days !== null && days.length > 0 && (
        <>
          <fieldset className="pick" {...field("day")}>
            <legend>Day</legend>
            {days.map((day) => (
              <label key={day.date}>
                <input type="radio" value={day.date} {...register("day")} />
                <span>{day.label}</span>
              </label>
            ))}
            {errors.day && <span className="basis-full">{problem("day")}</span>}
          </fieldset>
          <fieldset className="pick" {...field("start")}>
            <legend>Time</legend>
            {slots.length === 0 && (
              <p className="text-[0.9375rem] text-mut">
                Pick a day to see its times.
              </p>
            )}
            {slots.map((slot) => (
              <label key={slot.start}>
                <input
                  type="radio"
                  value={slot.start}
                  disabled={slot.taken}
                  {...register("start")}
                />
                <span>
                  {slot.label}
                  {slot.taken && <span className="sr"> (taken)</span>}
                </span>
              </label>
            ))}
            {errors.start && (
              <span className="basis-full">{problem("start")}</span>
            )}
          </fieldset>
        </>
      )}

      {failure && (
        <p role="alert" className="err">
          {failure}
        </p>
      )}
      <button
        type="submit"
        className={buttonClass("primary", "lg")}
        disabled={!open || isSubmitting}
      >
        Book the call
      </button>
      <p className="text-[0.875rem] text-mut">
        We use these details to arrange the call. Times shown struck through are
        taken.
      </p>
    </form>
  );
}
