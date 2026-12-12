import { PageHero } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Photo, SectionHead } from "@/components/ui";
import { contact } from "@/content/club";
import { affiliations, partners } from "@/content/sponsors";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Sponsors and partners",
  description: "Sponsor Carrington RUFC and put your business in front of the local community in Carrington, Partington and Trafford. Shirt, matchday and social sponsorship.",
  path: "/sponsors",
});

const options = [
  { title: "Shirt sponsorship", body: "Your name on the front, back or sleeve of the red and gold, in every match and every photo." },
  { title: "Matchday and pitch side", body: "Boards, banners and matchday mentions in front of players, families and visiting clubs." },
  { title: "Digital and social", body: "Your logo on this website and features across the club’s social channels." },
  { title: "Kit, equipment and events", body: "Support training kit, balls and equipment, or back a club social or community event." },
];

export default function SponsorsPage() {
  const shown = publishable(partners);
  return (
    <>
      <PageHero
        title="Sponsors and partners"
        intro={<p>Grassroots rugby runs on local support. Partnering with Carrington puts your business at the heart of a club with deep roots in the community.</p>}
        photo="maul"
        crumbs={[{ href: "/sponsors", label: "Sponsors" }]}
      />

      {shown.length ? (
        <section aria-labelledby="current" className="py-section">
          <div className="frame">
            <SectionHead id="current" title="Our partners" />
            <ul className="mt-12 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
              {shown.map((p) => (
                <Confirm key={p.name} fact={p} as="li" className="flex min-h-40 flex-col justify-end bg-white p-6">
                  <span className="font-display text-3xl leading-none font-extrabold uppercase">{p.name}</span>
                  <span className="mt-2 text-slate">{p.role}</span>
                  {p.href ? <a href={p.href} className="link mt-3 text-sm font-semibold" rel="noopener noreferrer sponsored" target="_blank">Visit website<span className="sr-only"> for {p.name} (opens in a new tab)</span></a> : null}
                </Confirm>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="options" className="on-navy bg-navy py-section text-white">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="options" tone="dark" title="Ways to partner with the Pigs">
              <p>Packages can be shaped around your budget and what you want to achieve.</p>
            </SectionHead>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden">
              <Photo name="squad" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <ul className="grid gap-px self-start bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {options.map((o) => (
              <li key={o.title} className="bg-navy p-7">
                <h3 className="text-heading text-gold uppercase">{o.title}</h3>
                <p className="mt-3 text-mist">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sponsor-form" className="bg-chalk py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="sponsor-form" title="Start a conversation">
              <p>Tell us about your business and what you’re looking for.</p>
            </SectionHead>
            <div className="mt-10">
              <h3 className="font-display text-2xl font-extrabold uppercase">Affiliations</h3>
              <ul className="mt-3 space-y-2">
                {affiliations.map((a) => (
                  <li key={a.name}><a className="link" href={a.href} target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-white p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm to={contact.email.value} defaultInterest="sponsorship" heading="Sponsorship enquiry" />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Sponsors", path: "/sponsors" }])} />
    </>
  );
}
