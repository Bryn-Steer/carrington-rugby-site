import { Closing, IntroWindow, TrainingTimetable } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Frame, Lines, TextLink } from "@/components/ui";
import { matchday, officials, teams } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isPublishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Teams",
  description: "Carrington RUFC fields a senior men’s XV in league rugby on Saturdays. Beginners, returning and experienced players train together on Wednesday evenings.",
  path: "/teams",
});

const pathways = [
  { title: "New to rugby", body: "You’ll learn to pass, catch, tackle and ruck safely before you’re asked to play a game. Experienced players will look after you in drills, and when you and the coaches feel you’re ready, you’ll get your first run-out." },
  { title: "Returning to rugby", body: "Played at school, university or another club years ago? The skills come back faster than you’d think. Train at your own pace and build back towards Saturdays." },
  { title: "Experienced players", body: "New to the area or looking for a club that enjoys its rugby? Come to training, meet the captain, and you could be playing within weeks, subject to RFU registration." },
];

export default function TeamsPage() {
  const team = teams[0];
  const leaders = officials.filter((o) => o.role !== "Chairman").filter(isPublishable);
  return (
    <>
      <IntroWindow
        title={["One club.", <span key="v" className="voice text-gold">One squad.</span>]}
        crumbs={[{ href: "/teams", label: "Teams" }]}
        photo="huddle"
        focus="40% 60%"
        intro={<p>Carrington is a single-squad club. Everyone trains together, and Saturday’s team is picked from whoever turns up and puts the work in.</p>}
      />

      {/* The XV: type as the image */}
      <section aria-labelledby="first-xv" className="overflow-hidden bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p aria-hidden="true" className="font-display text-[clamp(10rem,30vw,26rem)] leading-[0.72] font-bold tracking-[-0.06em] text-midnight [font-variation-settings:'wdth'_75,'opsz'_96]">
              XV
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Folio n={team.short}>The senior side</Folio>
            <Confirm fact={team} as="div">
              <h2 id="first-xv" className="mt-8 text-title">{team.name}</h2>
              <p className="mt-6 text-lede text-stone">{team.description}</p>
            </Confirm>
            <dl className="mt-10 border-t border-midnight/15">
              {[
                { k: "Matches", v: `${matchday.day.value}s`, fact: matchday.day },
                { k: "Kick-off", v: matchday.kickoff.value, fact: matchday.kickoff },
                ...leaders.map((o) => ({ k: o.role, v: o.name, fact: o })),
              ].map((r) => (
                <Confirm key={r.k} fact={r.fact} as="div" className="flex items-baseline justify-between gap-6 border-b border-midnight/15 py-4">
                  <dt className="label text-stone">{r.k}</dt>
                  <dd className="text-right font-semibold">{r.v}</dd>
                </Confirm>
              ))}
            </dl>
            <div className="mt-8"><TextLink href="/fixtures">Fixtures and results</TextLink></div>
          </div>
        </div>
      </section>

      {/* Pathways as editorial rows beside a photograph */}
      <section aria-labelledby="pathways" className="border-t border-midnight/10 bg-paper-2 py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="02">Where you fit in</Folio>
            <h2 id="pathways" className="mt-10 text-title" data-reveal="">
              <Lines lines={["No trials.", <span key="v" className="voice text-red-deep">No minimum standard.</span>]} />
            </h2>
            <Frame name="tackle" sizes="(min-width: 1024px) 30vw, 100vw" box="aspect-[4/5]" className="mt-12 hidden lg:block" slant="tr" slantScale={0.3} focus="55% 40%" caption="Saturday, at full tilt." />
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {pathways.map((p, i) => (
              <li key={p.title} className="border-t border-midnight/15 py-10 first:pt-0 first:border-t-0 lg:first:pt-2" data-reveal="fade">
                <p className="label text-red-deep">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-heading">{p.title}</h3>
                <p className="mt-4 max-w-xl text-lede text-stone">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="train" className="bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="03">Train with the squad</Folio>
            <h2 id="train" className="mt-10 text-heading">Everyone starts on a Wednesday.</h2>
            <div className="mt-8"><TextLink href="/training">What happens at training</TextLink></div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><TrainingTimetable /></div>
        </div>
      </section>

      <section aria-labelledby="other-rugby" className="border-t border-midnight/10 bg-paper py-16">
        <div className="frame grid gap-6 lg:grid-cols-12">
          <h2 id="other-rugby" className="text-heading lg:col-span-5">Looking for women’s, junior or mini rugby?</h2>
          <p className="text-stone lg:col-span-6 lg:col-start-7">
            Carrington currently runs a senior men’s team. If you’d like to see other sections at the club, or want help finding a team nearby, <a href="/contact" className="link font-semibold text-midnight">get in touch</a> and we’ll point you in the right direction.
          </p>
        </div>
      </section>

      <Closing photo="duskCoach" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Teams", path: "/teams" }])} />
    </>
  );
}
