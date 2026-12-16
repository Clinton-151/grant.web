import { ButtonLink } from "@/components/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pb-20 pt-40">
      <div className="wrap text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mx-auto mt-5 max-w-2xl text-5xl sm:text-7xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-sage">
          The page may have moved, or the address may be incorrect.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}