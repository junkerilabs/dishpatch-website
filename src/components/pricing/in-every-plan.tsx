import { Included } from "@/components/included";

/** "In every plan": the same list the home page shows under "What is included". */
export function InEveryPlan() {
  return (
    <section className="wrap sec" aria-labelledby="every-plan-heading">
      <div className="mb-[clamp(20px,3vw,36px)]">
        <h2 id="every-plan-heading" className="d h2">
          In every plan
        </h2>
        <p className="lead mt-3 max-w-[32em]">
          Nothing below is an add-on, and no plan leaves any of it out.
        </p>
      </div>
      <Included />
    </section>
  );
}
