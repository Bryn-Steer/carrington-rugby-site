import { JoinBand, MoreLink, PageHero, TrainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Photo, SectionHead } from "@/components/ui";
import { matchday, officials, teams } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Teams",
  description: "Carrington RUFC fields a senior men’s XV in league rugby on Saturdays. Beginners, returning and experienced players train together on Wednesday evenings.",
  path: "/teams",
});

export default function TeamsPage() {
  const team = teams[0];
  return (
    <>
      <PageHero
        title="One club. One squad."
        intro={<p>Carrington is a single-squad club. Everyone trains together, and Saturday’s team is picked from whoever turns up and puts the work in.</p>}
        photo="huddle"
        crumbs={[{ href: "/teams", label: "Teams" }]}
      />

      <section aria-labelledby="first-xv" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="relative min-h-[22rem] overflow-hidden lg:col-span-6">
            <Photo name="maul" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div aria-hidden="true" className="halves absolute bottom-0 left-0 h-3 w-1/3 [--halves-angle:90deg]" />
          </div>
          <div className="lg:col-span-6">
            <p className="kicker text-scarlet">{team.short}</p>
            <Confirm fact={team} as="div">
              <h2 id="first-xv" className="mt-2 text-title uppercase">{team.name}</h2>
              <p className="mt-5 text-lede text-slate">{team.description}</p>
            </Confirm>
            <dl className="mt-10 grid gap-px bg-navy/15 sm:grid-cols-2">
              <Confirm fact={matchday.day} as="div" className="bg-white p-5">
                <dt className="kicker text-slate">Matches</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold uppercase">{matchday.day.value}s</dd>
              </Confirm>
              <Confirm fact={matchday.kickoff} as="div" className="bg-white p-5">
                <dt className="kicker text-slate">Kick-off</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold uppercase">{matchday.kickoff.value}</dd>
              </Confirm>
              {officials.filter((o) => o.role !== "Chairman").map((o) => (
                <Confirm key={o.role} fact={o} as="div" className="bg-white p-5">
                  <dt className="kicker text-slate">{o.role}</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold uppercase">{o.name}</dd>
                </Confirm>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <MoreLink href="/fixtures">Fixtures and results</MoreLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pathways" className="bg-chalk py-section">
        <div className="frame">
          <SectionHead id="pathways" title="Where do you fit in?">
            <p>There’s no trial and no minimum standard. Here’s what to expect depending on where you’re starting.</p>
          </SectionHead>
          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {[
              { title: "New to rugby", body: "You’ll learn to pass, catch, tackle and ruck safely before you’re asked to play a game. Experienced players will look after you in drills, and when you and the coaches feel you’re ready, you’ll get your first run-out." },
              { title: "Returning to rugby", body: "Played at school, university or another club years ago? The skills come back faster than you’d think. Train at your own pace and build back towards Saturdays." },
              { title: "Experienced players", body: "New to the area or looking for a club that enjoys its rugby? Come to training, meet the captain, and you could be playing within weeks, subject to RFU registration." },
            ].map((p) => (
              <div key={p.title} className="border-t-4 border-scarlet pt-5">
                <h3 className="text-heading uppercase">{p.title}</h3>
                <p className="mt-3 text-slate">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="training-facts" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHead id="training-facts" title="Train with the squad" />
            <div className="mt-8"><ButtonLink href="/training">Training details</ButtonLink></div>
          </div>
          <div className="lg:col-span-8"><TrainingFacts /></div>
        </div>
      </section>

      <section aria-labelledby="other-rugby" className="border-t border-navy/10 py-16">
        <div className="frame max-w-3xl">
          <h2 id="other-rugby" className="text-heading uppercase">Looking for women’s, junior or mini rugby?</h2>
          <p className="mt-3 text-slate">
            Carrington currently runs a senior men’s team. If you’d like to see other sections at the club, or want help finding a team nearby, <a href="/contact" className="link font-semibold text-navy">get in touch</a> and we’ll point you in the right direction.
          </p>
        </div>
      </section>

      <JoinBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Teams", path: "/teams" }])} />
    </>
  );
}
