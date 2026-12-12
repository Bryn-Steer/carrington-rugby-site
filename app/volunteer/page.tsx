import { PageHero } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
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
      <PageHero
        title="Help run the club"
        intro={<p>Carrington exists because volunteers keep it going. You don’t need to have played rugby to make a real difference.</p>}
        photo="duskCoach"
        crumbs={[{ href: "/volunteer", label: "Volunteer" }]}
      />

      <section aria-labelledby="ways" className="py-section">
        <div className="frame">
          <SectionHead id="ways" title="Ways to help">
            <p>Give as much or as little time as you can. One Saturday a month makes a difference.</p>
          </SectionHead>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <li key={r.title} className="border-t-4 border-navy pt-5">
                <h3 className="text-heading uppercase">{r.title}</h3>
                <p className="mt-3 text-slate">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="volunteer-form" className="bg-chalk py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="volunteer-form" title="Offer to help">
              <p>Tell us a little about yourself and what you’d like to do, and someone from the committee will be in touch.</p>
            </SectionHead>
          </div>
          <div className="bg-white p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm to={contact.email.value} defaultInterest="volunteering" heading="Your details" />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Volunteer", path: "/volunteer" }])} />
    </>
  );
}
