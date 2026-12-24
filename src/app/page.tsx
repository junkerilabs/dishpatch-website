import { Header } from "@/components/header";
import { TAGLINE } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" className="wrap sec">
        <h1 className="d h1">Dishpatch</h1>
        <p className="lead mt-4 max-w-[31em]">{TAGLINE}</p>
      </main>
    </>
  );
}
