"use client";

import { useRouter } from "next/navigation";
import { rememberBooking } from "@/lib/booking";
import { DemoForm } from "./demo-form";

/** The form on the Book a demo page: once booked, it goes on to the booked page. */
export function BookDemo() {
  const router = useRouter();
  return (
    <DemoForm
      onBooked={(start) => {
        rememberBooking(start);
        router.push("/demo/booked");
      }}
    />
  );
}
