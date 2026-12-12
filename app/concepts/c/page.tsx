import Image from "next/image";
import { Lines, Photo } from "@/components/ui";

/**
 * Concept C: Modern sporting culture.
 * A creative-studio composition: the crest's 17-degree split becomes a
 * photographic window, oversized type crosses its edge, mono labels and a
 * single red action. Graphic and contemporary, rooted in the crest.
 */
export default function ConceptC() {
  return (
    <section className="on-dark hero-in relative isolate min-h-[100svh] overflow-hidden bg-midnight text-bone">
      <header className="frame relative z-20 flex h-20 items-center gap-4">
        <Image src="/brand/crest.png" alt="" width={40} height={45} className="h-10 w-auto" />
        <span className="font-display text-2xl font-bold">Carrington</span>
        <span className="ml-auto hidden bg-red px-5 py-3 text-sm font-semibold sm:block">Join the club →</span>
        <span className="label">Menu =</span>
      </header>
      <div className="slant-host absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <div className="slant-bl absolute inset-0 [--slant-scale:1]" data-hero="photo">
          <Photo name="huddle" sizes="62vw" priority focus="60% 60%" />
          <div className="absolute inset-0 bg-midnight/25" />
        </div>
      </div>
      <div className="frame relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-end pb-12">
        <p className="label text-fog" data-hero="fade">01 — Carrington RUFC · Since 1957</p>
        <h1 className="mt-5 text-[clamp(4rem,13vw,14rem)] leading-[0.8]">
          <Lines lines={["Rugby.", <span key="v" className="voice">And everything</span>, "that comes with it."]} />
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-6" data-hero="fade">
          <span className="inline-flex min-h-14 items-center bg-red px-6 font-semibold">Find your place →</span>
          <span className="label text-fog">Wednesdays · 7pm · Free to try</span>
        </div>
      </div>
    </section>
  );
}
