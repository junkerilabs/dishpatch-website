import { Calculator } from "./calculator";
import { PlanCards } from "./plan-cards";

/** The cost section: what the plans cost, then a month of orders side by side. No marketplace or competitor is named. */
export function Comparison() {
  return (
    <section id="cost" className="band">
      <div className="wrap sec grid grid-cols-[minmax(0,1fr)] gap-[clamp(44px,6vw,80px)]">
        <PlanCards />
        <Calculator />
      </div>
    </section>
  );
}
