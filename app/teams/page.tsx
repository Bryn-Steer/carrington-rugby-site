import type { CSSProperties } from "react";
import { FactGrid, PageHeader, Rows, trainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Eyebrow, Picture, SectionHead, TextLink } from "@/components/ui";
import { matchday, officials, pathways, teams } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isPublishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Teams",
  description: "Carrington RUFC fields a senior men’s XV in league rugby on Saturdays. Beginners, returning and experienced players train together on Wednesday evenings.",
  path: "/teams",
});

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function TeamsPage() {
  const team = teams[0];
  const leaders = officials.filter((o) => o.role !== "Chairman").filter(isPublishable);
  return (
    <>
      <PageHeader
        title={["One club, one squad."]}
        crumbs={[{ href: "/teams", label: "Teams" }]}
        photo="huddle"
        focus="45% 62%"
        intro={<p>Carrington is a single-squad club. Everyone trains together, and Saturday’s team is picked from whoever turns up and puts the work in.</p>}
        actions={<ButtonLink href="/membership">Join the squad</ButtonLink>}
      />

      <section aria-labelledby="first-xv" className="section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Picture name="tackle" sizes="(min-width: 1024px) 45vw, 100vw" ratio="aspect-[4/3]" focus="50% 40%" className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>{team.short}</Eyebrow>
            <Confirm fact={team} as="div">
              <h2 id="first-xv" className="mt-5 text-h2" data-reveal="">{team.name}</h2>
              <p className="mt-5 text-muted" data-reveal="" style={i(1)}>{team.description}</p>
            </Confirm>
            <dl className="mt-8 border-t border-line" data-reveal="" style={i(2)}>
              {[
                { k: "Matches", v: `${matchday.day.value}s`, fact: matchday.day },
                { k: "Kick-off", v: matchday.kickoff.value, fact: matchday.kickoff },
                ...(leaders.length
                  ? leaders.map((o) => ({ k: o.role, v: o.name, fact: o }))
                  : [{ k: "Captains", v: "Meet them at training", fact: { status: "verified" as const, source: "Site copy" } }]),
              ].map((r) => (
                <Confirm key={r.k} fact={r.fact} as="div" className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="text-muted">{r.k}</dt>
                  <dd className="text-right font-semibold">{r.v}</dd>
                </Confirm>
              ))}
            </dl>
            <div className="mt-8"><TextLink href="/fixtures">Fixtures and results</TextLink></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pathways" className="pb-[var(--section)]">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="pathways" eyebrow="Where you fit in" title="No trials. No minimum standard." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Rows items={pathways.map((p) => ({ title: p.title, text: p.body, href: "/membership" }))} />
          </div>
        </div>
      </section>

      <section aria-labelledby="train" className="on-red bg-red-glow grain mask-in relative overflow-hidden text-white">
        <div className="frame section">
          <SectionHead
            id="train"
            layout="row"
            eyebrow="Train with the squad"
            title="Everyone starts on a Wednesday."
            action={<ButtonLink href="/training" variant="white">What happens at training</ButtonLink>}
          />
          <div className="mt-12"><FactGrid items={trainingFacts()} tone="dark" /></div>
        </div>
      </section>

      <section aria-labelledby="other-rugby" className="section">
        <div className="frame grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="other-rugby" className="text-h3 lg:col-span-5">Looking for women’s, junior or mini rugby?</h2>
          <p className="text-muted lg:col-span-6 lg:col-start-7">
            Carrington currently runs a senior men’s team. If you’d like to see other sections at the club, or want help finding a team nearby, <a href="/contact" className="link font-semibold text-ink">get in touch</a> and we’ll point you in the right direction.
          </p>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Teams", path: "/teams" }])} />
    </>
  );
}
