import { JoinBand, MoreLink, PageHero } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Photo, SectionHead } from "@/components/ui";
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
      <PageHero
        title="A club where everyone belongs"
        intro={<p>Carrington RUFC has played rugby union in this corner of Greater Manchester since {club.founded}. Known to everyone as the Pigs, the club is run by volunteers and open to anyone who wants to play.</p>}
        photo="squad"
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section aria-labelledby="mission" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead id="mission" title="What we’re here for">
              <Confirm fact={{ status: "existing", source: "v1 About page: “Our Mission” and “Our Vision”" }} as="div">
                <p>To run a welcoming, inclusive rugby club where people of all abilities and backgrounds can enjoy the game, grow in confidence and feel part of a strong community.</p>
                <p className="mt-4">We want Carrington to be known as the home of inclusive rugby in Manchester: a club where community, enjoyment and opportunity come before ego.</p>
              </Confirm>
            </SectionHead>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8">
            <Photo name="duskCoach" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="bg-chalk py-section">
        <div className="frame">
          <SectionHead id="values" title="What the Pigs stand for" />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.title} className="border-t-4 border-navy pt-5">
                <h3 className="text-heading uppercase">{v.title}</h3>
                <p className="mt-3 max-w-md text-slate">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="people" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="people" title="The people who run it">
              <p>Carrington is run entirely by volunteers: players, former players and friends of the club who give up their evenings and weekends.</p>
            </SectionHead>
            <div className="mt-8"><MoreLink href="/volunteer">Lend a hand</MoreLink></div>
          </div>
          <dl className="grid gap-px self-start bg-navy/15 sm:grid-cols-3 lg:col-span-7">
            {officials.map((o) => (
              <Confirm key={o.role} fact={o} as="div" className="bg-white p-6">
                <dt className="kicker text-slate">{o.role}</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold uppercase">{o.name}</dd>
              </Confirm>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="heritage" className="on-navy bg-navy py-section text-white">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead id="heritage" tone="dark" title={`Founded ${club.founded}. Still here.`}>
              <p>From the Shell works team to the club it is today, Carrington has survived losing its ground, a change of name and a spell out of the league, every time thanks to the people who refused to let it go.</p>
            </SectionHead>
            <div className="mt-8 [&_a]:text-white"><MoreLink href="/history">Read the club history</MoreLink></div>
          </div>
          <ul className="lg:col-span-5">
            {honours.map((h) => (
              <li key={h.season} className="border-t-2 border-gold pt-4">
                <p className="font-display text-6xl leading-none font-extrabold text-gold">{h.season}</p>
                <p className="mt-2 text-lede">{h.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
