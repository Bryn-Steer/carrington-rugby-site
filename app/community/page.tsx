import type { CSSProperties } from "react";
import { Closing } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Frame, Lines, TextLink } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Community and club life",
  description: "Socials, traditions and community at Carrington RUFC: The Windmill, Unders v Overs, the Family Funday and the friendships that last beyond rugby.",
  path: "/community",
});

const traditions = [
  { title: "The Windmill", when: "Since the Manchester Road years", body: "With no alcohol allowed on Shell property, The Windmill pub opposite the Manchester Road pitch became the club’s spiritual home, and its landlords made the players welcome." },
  { title: "Unders v Overs", when: "End of season", body: "The end-of-season match between the club’s younger and older players. Scores get settled, bragging rights get decided, and the Unders took it in 2017." },
  { title: "Christmas night out", when: "December", body: "The squad scrubs up and digs out its loudest Christmas jumpers for the club’s festive night out." },
];

export default function CommunityPage() {
  return (
    <>
      {/* Opening: a contact sheet rather than one hero photograph */}
      <section aria-labelledby="community-title" className="on-dark hero-in relative overflow-hidden bg-midnight pt-32 pb-16 text-bone sm:pt-40 sm:pb-24">
        <div className="frame">
          <nav aria-label="Breadcrumb" className="label text-fog">
            <ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true" className="opacity-50">/</li><li aria-current="page">Community</li></ol>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 id="community-title" className="text-display lg:col-span-8">
              <Lines lines={["The friendships", <span key="v" className="voice text-gold">outlast the bruises.</span>]} />
            </h1>
            <p className="max-w-sm text-lede text-fog lg:col-span-4" data-hero="fade">
              Players come for the rugby and stay for the people. Here’s what club life at Carrington looks like off the pitch.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-12 gap-3 sm:gap-5">
            <div className="col-span-7 sm:col-span-5" data-hero="fade"><Frame name="socialGroup" sizes="(min-width: 640px) 40vw, 60vw" box="aspect-[4/3]" reveal={false} priority /></div>
            <div className="col-span-5 mt-16 sm:col-span-3 sm:mt-24" data-hero="fade" style={{ "--i": 1 } as CSSProperties}><Frame name="summerSocial" sizes="(min-width: 640px) 25vw, 40vw" box="aspect-[3/4]" reveal={false} /></div>
            <div className="col-span-12 sm:col-span-4 sm:-mt-10" data-hero="fade" style={{ "--i": 2 } as CSSProperties}><Frame name="squadLine" sizes="(min-width: 640px) 33vw, 100vw" box="aspect-[16/10]" reveal={false} /></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="belonging" className="bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Folio n="01">A club built around people</Folio>
          </div>
          <div className="lg:col-span-7">
            <h2 id="belonging" className="text-[clamp(2rem,3.8vw,3.8rem)] leading-[0.98]" data-reveal="fade">
              The focus has never only been on results. <span className="voice text-red-deep">Every member shapes the club,</span> and plenty of the strongest friendships are made after the final whistle.
            </h2>
            <p className="mt-10 max-w-xl text-lede text-stone">
              Being part of a team brings routine, accountability and a sense of purpose. Lots of players join to get fit and stay because of what the club does for them.
            </p>
          </div>
        </div>
      </section>

      {/* Traditions: three editorial entries, each with its own rhythm */}
      <section aria-labelledby="traditions" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame">
          <Folio n="02">Club traditions</Folio>
          <h2 id="traditions" className="sr-only">Club traditions</h2>
          <div className="mt-12 border-t border-midnight/15">
            {traditions.map((t, i) => (
              <article key={t.title} className="grid gap-4 border-b border-midnight/15 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10" data-reveal="fade">
                <p className="label text-red-deep lg:col-span-2">{String(i + 1).padStart(2, "0")} · {t.when}</p>
                <h3 className="voice text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.9] lg:col-span-5">{t.title}</h3>
                <p className="max-w-md text-stone lg:col-span-4 lg:col-start-9 lg:pt-3">{t.body}</p>
              </article>
            ))}
          </div>
          <p className="label mt-6 text-stone">From the club’s published history and news. Dates for this season’s socials will be announced by the club.</p>
        </div>
      </section>

      <section aria-labelledby="giving-back" className="on-dark bg-midnight py-section text-bone">
        <div className="frame grid gap-14 lg:grid-cols-12 lg:items-center">
          <Frame name="huddleMono" sizes="(min-width: 1024px) 45vw, 100vw" box="aspect-[16/10]" className="lg:col-span-6" slant="bl" slantScale={0.25} />
          <div className="lg:col-span-5 lg:col-start-8">
            <Folio n="03" tone="dark">Giving back</Folio>
            <h2 id="giving-back" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Something bigger", <span key="v" className="voice text-gold">than a match.</span>]} />
            </h2>
            <p className="mt-8 text-fog">On 18 July 2015 the club held a Family Funday to raise money for the Willow Rose Fund, a family fund run with Muscular Dystrophy UK.</p>
            <div className="mt-8"><TextLink href="/news/family-funday-2015">Read about the Funday</TextLink></div>
            <div className="mt-14 border-t border-white/12 pt-8">
              <h3 className="text-2xl">Running an event in the area?</h3>
              <p className="mt-3 text-fog">If you’re organising a community event in Carrington, Partington or nearby and would like the club involved, get in touch.</p>
              <div className="mt-5"><TextLink href="/contact">Contact the club</TextLink></div>
            </div>
          </div>
        </div>
      </section>

      <Closing photo="lineout" title={["Come for the rugby.", <span key="v" className="voice text-gold">Stay for the people.</span>]} secondary={{ href: "/volunteer", label: "Volunteer with us" }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Community", path: "/community" }])} />
    </>
  );
}
