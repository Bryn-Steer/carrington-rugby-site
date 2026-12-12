import { ButtonLink, Lines, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="on-dark hero-in relative isolate min-h-[85svh] overflow-hidden bg-midnight pt-40 pb-24 text-bone">
      <div aria-hidden="true" className="slant-host absolute inset-x-0 bottom-0 h-1/2">
        <div className="slant-tr absolute inset-0 bg-navy [--slant-scale:1]" />
      </div>
      <div className="frame relative">
        <p className="label text-gold">Error 404 · Page not found</p>
        <h1 className="mt-6 text-colossal">
          <Lines lines={["Knocked", <span key="v" className="voice">on.</span>]} />
        </h1>
        <p className="mt-8 max-w-lg text-lede text-fog" data-hero="fade">That page isn’t here. It may have moved when the site was rebuilt. Restart from one of these.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" data-hero="fade">
          <ButtonLink href="/" variant="red-on-dark" className="min-w-56">Back to the start</ButtonLink>
          <TextLink href="/training">Training</TextLink>
          <TextLink href="/fixtures">Matchday</TextLink>
          <TextLink href="/contact">Contact</TextLink>
        </div>
      </div>
    </section>
  );
}
