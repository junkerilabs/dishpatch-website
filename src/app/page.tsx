import { Header } from "@/components/header";
import { CostStrip } from "@/components/home/cost-strip";
import { Hero } from "@/components/home/hero";
import { Ordering } from "@/components/home/ordering";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <CostStrip />
        <section
          id="product"
          aria-label="The product"
          className="wrap sec grid grid-cols-[minmax(0,1fr)] gap-[clamp(48px,7vw,96px)]"
        >
          <Ordering />
        </section>
      </main>
    </>
  );
}
