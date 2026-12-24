import { ButtonLink } from "@/components/button";
import { Header } from "@/components/header";
import { NOT_FOUND_METADATA } from "@/content/pages";

export const metadata = NOT_FOUND_METADATA;

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap sec">
        <h1 className="d h1">This page is not here</h1>
        <p className="lead mt-4 max-w-[31em]">
          The address may be mistyped, or the page may have moved.
        </p>
        <p className="mt-6">
          <ButtonLink href="/" variant="ink" size="lg">
            Go to the home page
          </ButtonLink>
        </p>
      </main>
    </>
  );
}
