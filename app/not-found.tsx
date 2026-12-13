import { ButtonLink, Eyebrow, Lines, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="hero-in">
      <div className="frame flex min-h-[70svh] flex-col justify-center py-24">
        <Eyebrow>Page not found</Eyebrow>
        <h1 className="mt-6 max-w-[14ch] text-display">
          <Lines lines={["Knocked on."]} />
        </h1>
        <p className="mt-6 max-w-lg text-lead text-muted" data-hero="fade">That page isn’t here. It may have moved when the site was rebuilt. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5" data-hero="fade">
          <ButtonLink href="/">Back to the start</ButtonLink>
          <TextLink href="/training">Training</TextLink>
          <TextLink href="/fixtures">Fixtures</TextLink>
          <TextLink href="/contact">Contact</TextLink>
        </div>
      </div>
    </section>
  );
}
