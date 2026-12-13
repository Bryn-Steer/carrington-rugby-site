import type { CSSProperties } from "react";
import { PageHeader } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Picture, SectionHead } from "@/components/ui";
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
      <PageHeader
        title={["The club runs on people like you."]}
        crumbs={[{ href: "/volunteer", label: "Volunteer" }]}
        intro={<p>Carrington exists because volunteers keep it going. You don’t need to have played rugby to make a real difference. One Saturday a month helps.</p>}
        actions={<a href="#offer" className="link font-semibold">Offer to help</a>}
      />

      <section aria-labelledby="ways" className="pb-[var(--section)]">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="ways" eyebrow="Ways to help" title="Give as much or as little time as you can." />
            <Picture name="conesDetail" sizes="(min-width: 1024px) 30vw, 100vw" ratio="aspect-[4/3]" className="mt-10" caption="Someone has to put the cones out." />
          </div>
          <ul className="grid gap-x-8 self-start sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {roles.map((r, n) => (
              <li key={r.title} className="border-t border-line py-6" data-reveal="" style={{ "--i": n % 2 } as CSSProperties}>
                <h3 className="text-h3">{r.title}</h3>
                <p className="mt-2 text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offer" aria-labelledby="volunteer-form" className="panel scroll-mt-16 bg-sand">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="volunteer-form" eyebrow="Offer to help" title="Tell us what you’d enjoy." intro={<p>Tell us a little about yourself and what you’d like to do, and someone from the committee will be in touch.</p>} />
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} defaultInterest="volunteering" heading="Your details" />
          </div>
        </div>
      </section>
      <div className="h-[var(--section)]" aria-hidden="true" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Volunteer", path: "/volunteer" }])} />
    </>
  );
}
