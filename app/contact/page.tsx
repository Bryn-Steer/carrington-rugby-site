import Link from "next/link";
import { PageHeader } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { channels, contact, matchday, socials, training, trainingWhere } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Carrington RUFC. Email carringtonrufc@gmail.com about playing, membership, sponsorship or anything else, or message the Pigs on Instagram for a quick question.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title={["Get in touch."]}
        crumbs={[{ href: "/contact", label: "Contact" }]}
        intro={<p>Email the club about playing, membership, sponsorship or anything else. For a quick question, message us on Instagram.</p>}
      >
        <Confirm fact={contact.email} as="div" className="mt-12 block">
          <a href={channels.email.href} className="group grid gap-3 rounded-[var(--radius-lg)] bg-white px-6 py-7 sm:px-10 sm:py-9" data-hero="fade">
            <span className="text-small text-muted">
              <span className="block font-semibold text-ink">{channels.email.label}</span>
              {channels.email.useFor}
            </span>
            <span className="text-h2 break-all transition-colors group-hover:text-red-deep sm:break-normal">{channels.email.address}</span>
          </a>
        </Confirm>
        <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="group mt-3 grid gap-3 rounded-[var(--radius-lg)] bg-white px-6 py-7 sm:px-10 sm:py-9" data-hero="fade">
          <span className="text-small text-muted">
            <span className="block font-semibold text-ink">{channels.instagram.label}</span>
            {channels.instagram.useFor}
          </span>
          <span className="text-h2 break-all transition-colors group-hover:text-red-deep sm:break-normal">{channels.instagram.handle}</span>
          <span className="sr-only"> (opens Instagram in a new tab)</span>
        </a>
        <dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t border-line py-6">
            <dt className="text-small text-muted">Training</dt>
            <dd className="mt-2">{training.day.value}s, {training.time.value}<br />{trainingWhere}.</dd>
          </div>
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
            <SectionHead id="message" eyebrow="Send a message" title="We’ll get back to you." intro={<p>This sends an email to the club, and someone will reply by email. Rather just ask something quickly? <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="link font-semibold text-ink">Message us on Instagram<span className="sr-only"> (opens in a new tab)</span></a>.</p>} />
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
