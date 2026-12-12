import { JoinBand, MoreLink, PageHero } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Photo, SectionHead } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community and club life",
  description: "Socials, traditions and community at Carrington RUFC: The Windmill, Unders v Overs, the Family Funday and the friendships that last beyond rugby.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <>
      <PageHero
        title="More than rugby"
        intro={<p>Players come for the rugby and stay for the people. Here’s what club life at Carrington looks like off the pitch.</p>}
        photo="socialGroup"
        crumbs={[{ href: "/community", label: "Community" }]}
      />

      <section aria-labelledby="belonging" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHead id="belonging" title="A club built around people">
              <p>The focus at Carrington has never only been on results. Every member, from the newest player to the longest-serving, shapes the club, and plenty of the strongest friendships are made after the final whistle.</p>
              <p className="mt-4">Being part of a team brings routine, accountability and a sense of purpose. Lots of players join to get fit and stay because of what the club does for them.</p>
            </SectionHead>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden"><Photo name="summerSocial" sizes="(min-width: 1024px) 45vw, 100vw" /></div>
            <div className="relative aspect-square overflow-hidden"><Photo name="squadLine" sizes="(min-width: 1024px) 22vw, 50vw" /></div>
            <div className="relative aspect-square overflow-hidden"><Photo name="lineout" sizes="(min-width: 1024px) 22vw, 50vw" /></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="traditions" className="on-navy bg-navy py-section text-white">
        <div className="frame">
          <SectionHead id="traditions" tone="dark" title="Club traditions" />
          <div className="mt-12 grid gap-px bg-white/15 md:grid-cols-3">
            {[
              { title: "The Windmill", body: "With no alcohol allowed on Shell property, The Windmill pub opposite the Manchester Road pitch became the club’s spiritual home, and its landlords made the players welcome." },
              { title: "Unders v Overs", body: "The end-of-season match between the club’s younger and older players. Scores get settled, bragging rights get decided, and the Unders took it in 2017." },
              { title: "Christmas night out", body: "The squad scrubs up and digs out its loudest Christmas jumpers for the club’s festive night out." },
            ].map((t) => (
              <div key={t.title} className="bg-navy p-7">
                <h3 className="text-heading text-gold uppercase">{t.title}</h3>
                <p className="mt-3 text-mist">{t.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-mist">Traditions from the club’s published history and news. Dates for this season’s socials will be announced by the club.</p>
        </div>
      </section>

      <section aria-labelledby="giving-back" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="giving-back" title="Giving back">
              <p>On 18 July 2015 the club held a Family Funday to raise money for the Willow Rose Fund, a family fund run with Muscular Dystrophy UK.</p>
            </SectionHead>
            <div className="mt-8"><MoreLink href="/news/family-funday-2015">Read about the Funday</MoreLink></div>
          </div>
          <div className="border-l-8 border-gold bg-chalk p-8 lg:col-span-6 lg:col-start-7">
            <h3 className="text-heading uppercase">Running an event in the area?</h3>
            <p className="mt-3 text-slate">If you’re organising a community event in Carrington, Partington or nearby and would like the club involved, get in touch.</p>
            <div className="mt-6"><MoreLink href="/contact">Contact the club</MoreLink></div>
          </div>
        </div>
      </section>

      <JoinBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Community", path: "/community" }])} />
    </>
  );
}
