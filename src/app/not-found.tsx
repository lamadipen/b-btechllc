import { ButtonLink } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="section">
      <div className="container text-center">
        <p className="eyebrow">404</p>
        <h1 className="display mt-5">That page moved—or never shipped.</h1>
        <p className="lead mx-auto mt-6 max-w-xl">
          Let’s get you back to a useful path.
        </p>
        <ButtonLink href="/" className="mt-8">
          Return Home
        </ButtonLink>
      </div>
    </section>
  );
}
