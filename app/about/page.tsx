import type { CSSProperties } from "react";
import { FactGrid, PageHeader } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow, Picture, SectionHead, TextLink } from "@/components/ui";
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

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={["A club, not just a team."]}
        crumbs={[{ href: "/about", label: "The club" }]}
        photo="maul"
        focus="40% 50%"
        intro={<p>Carrington RUFC has played rugby union in this corner of Greater Manchester since {club.founded}. Known to everyone as the Pigs, the club is run by volunteers and open to anyone who wants to play.</p>}
      />

      <section aria-label="Club facts" className="pt-12 lg:pt-16">
        <div className="frame">
          <FactGrid
            columns={3}
            items={[
              { label: "Founded", value: String(club.founded), sub: `As ${club.foundedAs}` },
              { label: "Colours", value: "Red and gold", sub: "Known as the Pigs" },
              { label: "Affiliated to", value: club.constituentBody, sub: "Rugby Football Union" },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="mission" className="section">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Eyebrow>What we’re here for</Eyebrow>
            <h2 id="mission" className="mt-5 max-w-[18ch] text-h2" data-reveal="">The home of inclusive rugby in Manchester.</h2>
          </div>
          <Confirm fact={{ status: "existing", source: "v1 About page: “Our Mission” and “Our Vision”" }} as="div" className="lg:col-span-5 lg:col-start-8">
            <div className="space-y-5" data-reveal="" style={i(1)}>
              <p className="text-lead">To run a welcoming, inclusive rugby club where people of all abilities and backgrounds can enjoy the game, grow in confidence and feel part of a strong community.</p>
              <p className="text-muted">We want Carrington to be known as a club where community, enjoyment and opportunity come before ego.</p>
            </div>
          </Confirm>
        </div>
      </section>

      <section aria-labelledby="values" className="pb-[var(--section)]">
        <div className="frame">
          <SectionHead id="values" eyebrow="Our values" title="What the Pigs stand for." />
          <dl className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, n) => (
              <div key={v.title} className="border-t border-line py-6" data-reveal="" style={i(n)}>
                <dt className="text-h3">{v.title}</dt>
                <dd className="mt-2 text-small text-muted">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="people" className="on-red bg-red-glow grain mask-in relative overflow-hidden text-white">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Eyebrow>The people who run it</Eyebrow>
            <h2 id="people" className="mt-5 max-w-[14ch] text-h2" data-reveal="">Run by volunteers, every one of them.</h2>
            <p className="mt-5 max-w-md text-white/85" data-reveal="" style={i(1)}>
              Players, former players and friends of the club give up their evenings and weekends to keep Carrington going. There is always room for one more.
            </p>
            <div className="mt-8" data-reveal="" style={i(2)}><TextLink href="/volunteer">Lend a hand</TextLink></div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal="" style={i(1)}>
            <h3 className="text-small text-white/80">Officers of the club</h3>
            <dl className="mt-4 border-t border-line-dark">
              {officials.map((o) => (
                <Confirm key={o.role} fact={o} as="div" className="flex items-baseline justify-between gap-6 border-b border-line-dark py-5">
                  <dt className="text-white/80">{o.role}</dt>
                  <dd className="text-h3">{o.name}</dd>
                </Confirm>
              ))}
            </dl>
            <h3 className="mt-12 text-small text-white/80">Honours</h3>
            <dl className="mt-4 border-t border-line-dark">
              {honours.map((h) => (
                <div key={h.season} className="flex items-baseline justify-between gap-6 border-b border-line-dark py-5">
                  <dt className="tabular text-h3 text-gold">{h.season}</dt>
                  <dd className="text-right">{h.title}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="heritage" className="section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Picture name="squadLine" sizes="(min-width: 1024px) 50vw, 100vw" ratio="aspect-[16/10]" className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>Heritage</Eyebrow>
            <h2 id="heritage" className="mt-5 text-h2" data-reveal="">Founded in {club.founded}. Still here.</h2>
            <p className="mt-5 text-muted" data-reveal="" style={i(1)}>
              From the Shell works team to the club it is today, Carrington has survived losing its ground, a change of name and a spell out of the league, every time thanks to the people who refused to let it go.
            </p>
            <div className="mt-8" data-reveal="" style={i(2)}><TextLink href="/history">Read the club’s story</TextLink></div>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
