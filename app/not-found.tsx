import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="on-navy bg-navy pt-40 pb-28 text-white">
      <div className="frame max-w-3xl">
        <p className="kicker text-gold">Page not found</p>
        <h1 className="mt-4 text-display uppercase">Knocked on.</h1>
        <p className="mt-6 text-lede text-mist">
          That page isn’t here. It may have moved when the site was rebuilt. Try one of these instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="gold">Home</ButtonLink>
          <ButtonLink href="/training" variant="outline-light">Training</ButtonLink>
          <ButtonLink href="/fixtures" variant="outline-light">Fixtures</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">Contact</ButtonLink>
        </div>
      </div>
    </section>
  );
}
