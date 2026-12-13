import { CrestWatermark } from "@/components/brand";
import { ButtonLink, Eyebrow, Lines, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="hero-in on-red bg-red-glow grain relative overflow-hidden text-white">
      <CrestWatermark className="-right-[12%] -bottom-[10%]" size="min(80vw, 640px)" opacity={0.12} />
      <div className="frame flex min-h-[86svh] flex-col justify-end pt-[calc(var(--header-h)+4rem)] pb-[var(--section)]">
        <Eyebrow>Page not found</Eyebrow>
        <h1 className="mt-6 text-mega">
          <Lines lines={["Knocked", <span key="on" className="text-gold">on.</span>]} />
        </h1>
        <p className="mt-8 max-w-lg text-lead text-white/90" data-hero="fade">That page isn’t here. It may have moved when the site was rebuilt. Pick it up from one of these.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5" data-hero="fade">
          <ButtonLink href="/" variant="gold">Back to the start</ButtonLink>
          <TextLink href="/training">Training</TextLink>
          <TextLink href="/fixtures">Fixtures</TextLink>
          <TextLink href="/contact">Contact</TextLink>
        </div>
      </div>
    </section>
  );
}
