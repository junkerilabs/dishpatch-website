import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-4xl font-bold">Dishpatch</h1>
      <p className="mt-4 text-lg">
        A website, online ordering and rewards for independent restaurants, with
        no commission on food. <Link href="/terms">Terms</Link>
      </p>
    </main>
  );
}
