import { CONTACT_EMAIL } from "@/content/site";

/**
 * Stands where the form will be while a booking cannot be sent: no fields to
 * fill in for nothing. Once there is an address to write to, it says so.
 */
export function BookingSoon({
  email = CONTACT_EMAIL,
}: {
  email?: string | null;
}) {
  return (
    <section
      aria-labelledby="booking-heading"
      className="grid min-w-0 flex-[1.1_1_420px] gap-3 rounded-lg border border-line bg-card p-[clamp(18px,2.8vw,32px)]"
    >
      <h2 id="booking-heading" className="d text-[clamp(24px,2.6vw,32px)]">
        {email ? "Email us to book" : "Online booking opens soon."}
      </h2>
      {email ? (
        <p>
          Write to{" "}
          <a
            href={`mailto:${email}?subject=Book%20a%20demo`}
            className="font-bold"
          >
            {email}
          </a>{" "}
          with your restaurant’s name and when suits you.
        </p>
      ) : (
        <p className="text-ink2">You cannot book a call here yet.</p>
      )}
    </section>
  );
}
