import Image from "next/image";
import { Lines, Photo } from "@/components/ui";

/**
 * Concept B: Cinematic heritage.
 * Full-bleed photography on a deep navy foundation, a quiet transparent
 * header, gold used only for heritage details. Immersive, campaign-like.
 */
export default function ConceptB() {
  return (
    <section className="on-dark hero-in relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-midnight text-bone">
      <div className="absolute inset-0 -z-10" data-hero="photo">
        <Photo name="huddle" sizes="100vw" priority focus="50% 60%" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,19,34,0.55)_0%,rgba(11,19,34,0.1)_35%,rgba(11,19,34,0.92)_100%)]" />
      </div>
      <header className="frame flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <Image src="/brand/crest.png" alt="" width={40} height={45} className="h-11 w-auto" />
          <span className="label text-gold">Est. 1957</span>
        </div>
        <span className="label">Menu ≡</span>
      </header>
      <div className="frame mt-auto pb-14">
        <p className="label text-gold" data-hero="fade">Carrington RUFC · Greater Manchester</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(3.6rem,10vw,10.5rem)] leading-[0.82]">
          <Lines lines={["More than", <span key="v" className="voice text-gold">eighty minutes.</span>]} />
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6" data-hero="fade">
          <p className="max-w-md text-lede text-fog">A grassroots rugby club built on the people who turn up. Training Wednesdays. Everyone welcome.</p>
          <span className="inline-flex min-h-14 items-center bg-bone px-6 font-semibold text-midnight">Come to training →</span>
        </div>
      </div>
    </section>
  );
}
