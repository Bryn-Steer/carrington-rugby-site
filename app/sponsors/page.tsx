import { PageHeader, Rows } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { channels, contact, emailHref } from "@/content/club";
import { affiliations, partnerOptions, partners } from "@/content/sponsors";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Sponsors and partners",
  description: "Sponsor Carrington RUFC and put your business in front of the local community in Carrington, Partington and Trafford. Shirt, matchday and social sponsorship.",
  path: "/sponsors",
});

export default function SponsorsPage() {
  const shown = publishable(partners);
  return (
    <>
      <PageHeader
        title={["Your name on the red and gold."]}
        crumbs={[{ href: "/sponsors", label: "Sponsors" }]}
        photo="carry"
        intro={<p>Grassroots rugby runs on local support. Partnering with Carrington puts your business at the heart of a club with deep roots in the community.</p>}
        actions={<a href="#enquire" className="link font-semibold">Start a conversation</a>}
      />

      {shown.length ? (
        <section aria-labelledby="current" className="section">
          <div className="frame grid gap-8 lg:grid-cols-12 lg:gap-8">
            <SectionHead id="current" eyebrow="With thanks to" title="Our partners" className="lg:col-span-4" />
            <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
              {shown.map((p) => (
                <Confirm key={p.name} fact={p} as="li" className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line py-6">
                  <span className="text-h3">{p.name}</span>
                  <span className="flex items-baseline gap-6 text-small text-muted">
                    {p.role}
                    {p.href ? <a href={p.href} className="link font-semibold text-ink" rel="noopener noreferrer sponsored" target="_blank">Visit<span className="sr-only"> {p.name} (opens in a new tab)</span></a> : null}
                  </span>
                </Confirm>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="options" className={shown.length ? "pb-[var(--section)]" : "section"}>
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="options" eyebrow="Ways to partner" title="Shaped around your budget." intro={<p>Packages can be shaped around what you want to achieve: visibility, goodwill, or simply backing your local club.</p>} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><Rows items={partnerOptions.map((o) => ({ title: o.title, text: o.body }))} /></div>
        </div>
      </section>

      <section id="enquire" aria-labelledby="sponsor-form" className="panel scroll-mt-16 bg-sand">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="sponsor-form" eyebrow="Start a conversation" title="Let’s talk about your business." intro={<p>Tell us about your business and what you’re looking for, and someone from the committee will reply by email. You can also write to <a className="link font-semibold text-ink" href={emailHref("Sponsorship")}>{channels.email.address}</a> directly.</p>} />
            <div className="mt-10 border-t border-line pt-6">
              <h3 className="text-small text-muted">Affiliations</h3>
              <ul className="mt-3 space-y-2">
                {affiliations.map((a) => (
                  <li key={a.name}><a className="link font-semibold" href={a.href} target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} defaultInterest="sponsorship" heading="Sponsorship enquiry" />
          </div>
        </div>
      </section>
      <div className="h-[var(--section)]" aria-hidden="true" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Sponsors", path: "/sponsors" }])} />
    </>
  );
}
