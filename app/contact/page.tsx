import Link from "next/link";
import { PageHeader } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { contact, matchday, socials, training } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Carrington RUFC about playing, volunteering, sponsorship or anything else. Email the club or send a message through the website.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title={["Get in touch."]}
        crumbs={[{ href: "/contact", label: "Contact" }]}
        intro={<p>Questions about playing, volunteering, sponsorship or anything else. Email the club or send a message below.</p>}
      >
        <Confirm fact={contact.email} as="div" className="mt-12 block">
          <a href={`mailto:${contact.email.value}`} className="group flex flex-wrap items-baseline justify-between gap-4 rounded-[var(--radius-lg)] bg-white px-6 py-7 sm:px-10 sm:py-9" data-hero="fade">
            <span className="text-small text-muted">Email the club</span>
            <span className="text-h2 break-all transition-colors group-hover:text-red-deep sm:break-normal">{contact.email.value}</span>
          </a>
        </Confirm>
        <dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          <Confirm fact={training.venue} as="div" className="border-t border-line py-6">
            <dt className="text-small text-muted">Training</dt>
            <dd className="mt-2">{training.day.value}s, {training.time.value}<br />{training.venue.value}, {training.postcode.value}</dd>
          </Confirm>
          <Confirm fact={matchday.venue} as="div" className="border-t border-line py-6">
            <dt className="text-small text-muted">Matchdays</dt>
            <dd className="mt-2">{matchday.day.value}s. {matchday.venue.value}.</dd>
          </Confirm>
          <div className="border-t border-line py-6">
            <dt className="text-small text-muted">Follow the Pigs</dt>
            <dd className="mt-2">
              <ul className="space-y-1.5">
                {publishable(socials).map((s) => (
                  <Confirm key={s.label} fact={s} as="li">
                    <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}: {s.handle}<span className="sr-only"> (opens in a new tab)</span></a>
                  </Confirm>
                ))}
              </ul>
            </dd>
          </div>
          <div className="border-t border-line py-6">
            <dt className="text-small text-muted">Thinking of joining?</dt>
            <dd className="mt-2"><Link href="/membership" className="link font-semibold">Find your place</Link></dd>
          </div>
        </dl>
      </PageHeader>

      <section aria-labelledby="message" className="panel bg-sand">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="message" eyebrow="Send a message" title="We’ll get back to you." intro={<p>Someone from the club will reply by email.</p>} />
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} />
          </div>
        </div>
      </section>
      <div className="h-[var(--section)]" aria-hidden="true" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
