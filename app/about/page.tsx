import { Closing, IntroPaper } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Frame, Lines, TextLink } from "@/components/ui";
import { club, honours, officials } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the club",
  description: "Carrington RUFC is a community rugby union club in Carrington, Greater Manchester, founded in 1957. Our values, our people and what we stand for.",
  path: "/about",
});

const values = [
  { title: "Everyone gets a game", body: "Rugby is for every shape, size and background. We make room for beginners, returners and experienced players alike." },
  { title: "No judgement", body: "Nobody is expected to know it all on day one. Questions are welcome and mistakes are part of learning." },
  { title: "Fit for life", body: "Training builds strength and stamina, and the team gives you routine, purpose and people who notice when you’re missing." },
  { title: "Proudly Carrington", body: "Rooted in the area since 1957, built by volunteers, and proud to wear the red and gold." },
];

export default function AboutPage() {
  return (
    <>
      <IntroPaper
        title={["A club, not", <span key="v" className="voice text-red-deep">just a team.</span>]}
        crumbs={[{ href: "/about", label: "The club" }]}
        photo="squad"
        intro={<p>Carrington RUFC has played rugby union in this corner of Greater Manchester since {club.founded}. Known to everyone as the Pigs, the club is run by volunteers and open to anyone who wants to play.</p>}
      >
        <dl className="grid grid-cols-3 gap-4">
          {[["Founded", String(club.founded)], ["Colours", "Red and gold"], ["Affiliated", "Cheshire RFU"]].map(([k, v]) => (
            <div key={k}>
              <dt className="label text-stone">{k}</dt>
              <dd className="mt-2 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </IntroPaper>

      {/* Mission: a pull quote beside the plain statement */}
      <section aria-labelledby="mission" className="bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Folio n="01">What we’re here for</Folio>
            <h2 id="mission" className="voice mt-10 text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[1] text-midnight" data-reveal="fade">
              “The home of inclusive rugby in Manchester.”
            </h2>
          </div>
          <Confirm fact={{ status: "existing", source: "v1 About page: “Our Mission” and “Our Vision”" }} as="div" className="space-y-5 text-lede lg:col-span-5 lg:col-start-8 lg:pt-20">
            <p>To run a welcoming, inclusive rugby club where people of all abilities and backgrounds can enjoy the game, grow in confidence and feel part of a strong community.</p>
            <p className="text-stone">We want Carrington to be known as the home of inclusive rugby in Manchester: a club where community, enjoyment and opportunity come before ego.</p>
          </Confirm>
        </div>
      </section>

      {/* Values: a numbered manifesto */}
      <section aria-labelledby="values" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame">
          <Folio n="02">What the Pigs stand for</Folio>
          <h2 id="values" className="sr-only">What the Pigs stand for</h2>
          <ol className="mt-12 border-t border-midnight/15">
            {values.map((v, i) => (
              <li key={v.title} className="grid gap-4 border-b border-midnight/15 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10" data-reveal="fade">
                <span className="voice text-5xl leading-none text-red-deep sm:col-span-2 sm:text-7xl">{i + 1}.</span>
                <h3 className="text-[clamp(2rem,4.4vw,4.2rem)] leading-[0.9] sm:col-span-6">{v.title}</h3>
                <p className="max-w-sm text-stone sm:col-span-4">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The honours board: how a clubhouse records its people */}
      <section aria-labelledby="board" className="on-dark bg-midnight py-section text-bone">
        <div className="frame grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Folio n="03" tone="dark">The people who run it</Folio>
            <h2 id="board" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Run by volunteers,", <span key="v" className="voice text-gold">every one of them.</span>]} />
            </h2>
            <p className="mt-8 max-w-md text-fog">Players, former players and friends of the club give up their evenings and weekends to keep Carrington going. There is always room for one more.</p>
            <div className="mt-8"><TextLink href="/volunteer">Lend a hand</TextLink></div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-gold/40 p-6 sm:p-10">
              <p className="voice text-center text-2xl text-gold">Carrington RUFC</p>
              <p className="label mt-1 text-center text-fog">Officers of the club</p>
              <dl className="mt-8 border-t border-gold/25">
                {officials.map((o) => (
                  <Confirm key={o.role} fact={o} as="div" className="flex items-baseline justify-between gap-6 border-b border-gold/25 py-4">
                    <dt className="label text-fog">{o.role}</dt>
                    <dd className="voice text-[clamp(1.7rem,2.6vw,2.3rem)] leading-none text-bone">{o.name}</dd>
                  </Confirm>
                ))}
              </dl>
              <p className="voice mt-10 text-center text-2xl text-gold">Honours</p>
              <dl className="mt-4 border-t border-gold/25">
                {honours.map((h) => (
                  <div key={h.season} className="flex items-baseline justify-between gap-6 border-b border-gold/25 py-4">
                    <dt className="tabular font-display text-3xl font-bold text-gold [font-variation-settings:'wdth'_100,'opsz'_48]">{h.season}</dt>
                    <dd className="text-right text-bone">{h.title}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section aria-labelledby="heritage" className="bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center">
          <Frame name="squadLineMono" sizes="(min-width: 1024px) 50vw, 100vw" box="aspect-[16/9]" className="lg:col-span-6" slant="br" slantScale={0.2} caption="Arm in arm after a match." />
          <div className="lg:col-span-5 lg:col-start-8">
            <Folio n="04">Heritage</Folio>
            <h2 id="heritage" className="mt-10 text-title" data-reveal="">
              <Lines lines={[`Founded ${club.founded}.`, <span key="v" className="voice text-red-deep">Still here.</span>]} />
            </h2>
            <p className="mt-8 text-stone">From the Shell works team to the club it is today, Carrington has survived losing its ground, a change of name and a spell out of the league, every time thanks to the people who refused to let it go.</p>
            <div className="mt-8"><TextLink href="/history">Read the club’s story</TextLink></div>
          </div>
        </div>
      </section>

      <Closing photo="huddle" title={["There’s a place", <span key="v" className="voice text-gold">for you here.</span>]} secondary={{ href: "/training", label: "Training details" }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
