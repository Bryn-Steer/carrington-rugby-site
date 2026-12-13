import type { CSSProperties } from "react";
import { PageHeader } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Eyebrow, Picture, SectionHead, TextLink } from "@/components/ui";
import { traditions } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community and club life",
  description: "Socials, traditions and community at Carrington RUFC: The Windmill, Unders v Overs, the Family Funday and the friendships that last beyond rugby.",
  path: "/community",
});

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        title={["The friendships outlast the bruises."]}
        crumbs={[{ href: "/community", label: "Community" }]}
        photo="socialGroup"
        focus="50% 45%"
        intro={<p>Players come for the rugby and stay for the people. Here’s what club life at Carrington looks like off the pitch.</p>}
      />

      <section aria-labelledby="belonging" className="section">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4"><Eyebrow>A club built around people</Eyebrow></div>
          <div className="lg:col-span-8">
            <h2 id="belonging" className="text-statement" data-reveal="">
              The focus has never only been on results. Every member shapes the club, and plenty of the strongest friendships are made after the final whistle.
            </h2>
            <p className="mt-8 max-w-xl text-lead text-muted" data-reveal="" style={i(1)}>
              Being part of a team brings routine, accountability and a sense of purpose. Lots of players join to get fit and stay because of what the club does for them.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="traditions" className="pb-[var(--section)]">
        <div className="frame">
          <SectionHead id="traditions" eyebrow="Club traditions" title="The things we always do." />
          <div className="mt-12 grid gap-x-8 md:grid-cols-3">
            {traditions.map((t, n) => (
              <article key={t.title} className="border-t border-line py-6" data-reveal="" style={i(n)}>
                <p className="text-small text-red-deep">{t.when}</p>
                <h3 className="mt-3 text-h3">{t.title}</h3>
                <p className="mt-2 text-muted">{t.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-small text-muted">From the club’s published history and news. Dates for this season’s socials will be announced by the club.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6">
            <Picture name="summerSocial" sizes="(min-width: 640px) 50vw, 100vw" ratio="aspect-[4/3]" />
            <Picture name="squadLine" sizes="(min-width: 640px) 50vw, 100vw" ratio="aspect-[4/3]" delay={120} />
          </div>
        </div>
      </section>

      <section aria-labelledby="giving-back" className="on-red bg-red-glow grain mask-in relative overflow-hidden text-white">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Picture name="huddleMono" sizes="(min-width: 1024px) 45vw, 100vw" ratio="aspect-[4/3]" className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHead id="giving-back" eyebrow="Giving back" title="Something bigger than a match." intro={<p className="text-white/85">On 18 July 2015 the club held a Family Funday to raise money for the Willow Rose Fund, a family fund run with Muscular Dystrophy UK.</p>} />
            <div className="mt-8"><TextLink href="/news/family-funday-2015">Read about the Funday</TextLink></div>
            <div className="mt-12 border-t border-line-dark pt-8">
              <h3 className="text-h3">Running an event in the area?</h3>
              <p className="mt-3 text-white/85">If you’re organising a community event in Carrington, Partington or nearby and would like the club involved, get in touch.</p>
              <div className="mt-5"><TextLink href="/contact">Contact the club</TextLink></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Volunteer" className="section">
        <div className="frame flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-statement">Come for the rugby. Stay for the people.</p>
          <ButtonLink href="/volunteer" variant="ink">Volunteer with us</ButtonLink>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Community", path: "/community" }])} />
    </>
  );
}
