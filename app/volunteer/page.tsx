import { IntroPaper } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Frame } from "@/components/ui";
import { contact } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Volunteer",
  description: "Help run Carrington RUFC. Volunteer on matchdays, behind the scenes, or with coaching, photography and social media. No rugby experience needed.",
  path: "/volunteer",
});

const roles = [
  { title: "Matchday help", body: "Setting up, running the line, first aid cover, and making sure the opposition feel welcome." },
  { title: "Coaching support", body: "Helping run drills on Wednesday nights. Ex-players and anyone keen to get coaching qualifications are welcome." },
  { title: "Photos and social media", body: "Taking pictures on matchdays, writing up match reports, and keeping the club’s channels busy." },
  { title: "Committee and admin", body: "Fixtures, finance, kit, sponsorship and welfare. The jobs that keep a club running between matches." },
  { title: "Sponsorship and fundraising", body: "Bringing in local businesses and organising socials and events that help pay the bills." },
  { title: "Something else", body: "Got a skill you think could help? Tell us. There’s almost always something that needs doing." },
];

export default function VolunteerPage() {
  return (
    <>
      <IntroPaper
        title={["The club runs", <span key="v" className="voice text-red-deep">on people like you.</span>]}
        crumbs={[{ href: "/volunteer", label: "Volunteer" }]}
        intro={<p>Carrington exists because volunteers keep it going. You don’t need to have played rugby to make a real difference. One Saturday a month helps.</p>}
      >
        <a href="#offer" className="link font-semibold">Offer to help</a>
      </IntroPaper>

      <section aria-labelledby="ways" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="01">Ways to help</Folio>
            <h2 id="ways" className="mt-10 text-heading">Give as much or as little time as you can.</h2>
            <Frame name="conesDetail" sizes="(min-width: 1024px) 30vw, 100vw" box="aspect-[4/3]" className="mt-12" slant="tr" slantScale={0.25} caption="Someone has to put the cones out." />
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {roles.map((r, i) => (
              <li key={r.title} className="border-t border-midnight/15 py-8" data-reveal="fade">
                <span className="label text-red-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[0.95]">{r.title}</h3>
                <p className="mt-3 text-stone">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="offer" aria-labelledby="volunteer-form" className="scroll-mt-16 on-dark bg-midnight py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="text-bone lg:col-span-4">
            <Folio n="02" tone="dark">Offer to help</Folio>
            <h2 id="volunteer-form" className="mt-10 text-title">Tell us <span className="voice text-gold">what you’d enjoy.</span></h2>
            <p className="mt-6 text-fog">Tell us a little about yourself and what you’d like to do, and someone from the committee will be in touch.</p>
          </div>
          <div className="on-paper bg-paper p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} defaultInterest="volunteering" heading="Your details" />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Volunteer", path: "/volunteer" }])} />
    </>
  );
}
