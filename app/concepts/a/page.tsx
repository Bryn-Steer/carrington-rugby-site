import Image from "next/image";
import Link from "next/link";
import { Lines, Photo } from "@/components/ui";

/**
 * Concept A: Sporting editorial.
 * A light, typography-led sports publication. Masthead navigation, the club
 * as a magazine with issue numbering, photography set like a cover story.
 */
export default function ConceptA() {
  const today = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  return (
    <div className="min-h-[100svh] bg-paper text-midnight">
      <header className="frame pt-5">
        <div className="label flex items-center justify-between border-b border-midnight/15 pb-3 text-stone">
          <span>{today}</span>
          <span className="hidden sm:inline">Grassroots rugby union · Carrington, Greater Manchester</span>
          <Link href="/membership" className="text-red-deep">Join the club →</Link>
        </div>
        <div className="flex items-center justify-between gap-6 py-4">
          <Image src="/brand/crest.png" alt="" width={40} height={45} className="h-10 w-auto" />
          <p className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none font-extrabold tracking-[-0.04em] [font-variation-settings:'wdth'_100,'opsz'_96]">
            The Carrington <span className="voice font-normal text-red">Review</span>
          </p>
          <span className="label">Menu</span>
        </div>
        <nav className="label flex gap-6 overflow-x-auto border-y border-midnight py-3">
          {["01 Club", "02 Matchday", "03 Training", "04 Stories", "05 Community", "06 Contact"].map((l) => <span key={l} className="whitespace-nowrap">{l}</span>)}
        </nav>
      </header>

      <section className="frame hero-in grid gap-8 py-10 lg:grid-cols-12 lg:py-14">
        <div className="lg:col-span-7">
          <p className="label text-red-deep">Cover story · Issue 1957</p>
          <h1 className="mt-5 text-[clamp(3.5rem,10vw,10rem)] leading-[0.82]">
            <Lines lines={["Find your people.", <span key="b" className="voice">Play your game.</span>]} />
          </h1>
          <div className="mt-10 grid gap-6 border-t border-midnight/15 pt-6 sm:grid-cols-2" data-hero="fade">
            <p className="text-lede">Carrington RUFC has played rugby in this corner of Trafford since 1957. Never played, or not for years? There’s a place for you here.</p>
            <p className="text-stone">Training every Wednesday evening. Free to come and try. Bring boots and something to drink.</p>
          </div>
        </div>
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden" data-hero="photo">
            <Photo name="duskPlayer" sizes="40vw" priority />
          </div>
          <figcaption className="label mt-3 text-stone">Evening training. Photography: club archive.</figcaption>
        </figure>
      </section>
    </div>
  );
}
