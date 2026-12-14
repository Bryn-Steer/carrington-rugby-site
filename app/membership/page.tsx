import type { CSSProperties } from "react";
import { Suspense } from "react";
import { FactGrid, PageHeader, trainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquiryFormFromQuery } from "@/components/EnquiryFormFromQuery";
import { FindYourPlace } from "@/components/FindYourPlace";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { channels, contact } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join the club",
  description: "Join Carrington RUFC as a player, volunteer or supporter. Come to a free training session on a Wednesday evening and tell us you’re coming.",
  path: "/membership",
});

const steps = [
  { title: "Get in touch", body: "Send the short form below so the club knows you’re coming. It takes a minute." },
  { title: "Come to training", body: "Try a few Wednesday sessions. There’s no commitment and no cost to come and try." },
  { title: "Register and play", body: "When you’re ready for matches, the club registers you with the RFU and talks you through membership." },
];

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        title={["Join the club."]}
        crumbs={[{ href: "/membership", label: "Join the club" }]}
        intro={<p>Whether you want to play, help out or just be part of it, joining Carrington starts with a message and a Wednesday night.</p>}
        actions={<a href="#enquire" className="link font-semibold">Skip to the form</a>}
      />

      <section aria-labelledby="how" className="section">
        <div className="frame">
          <h2 id="how" className="sr-only">How joining works</h2>
          <ol className="grid gap-x-8 md:grid-cols-3">
            {steps.map((s, n) => (
              <li key={s.title} className="border-t border-line py-6" data-reveal="" style={{ "--i": n } as CSSProperties}>
                <span className="tabular text-small text-red-deep">Step {n + 1}</span>
                <h3 className="mt-3 text-h3">{s.title}</h3>
                <p className="mt-2 max-w-sm text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <Confirm fact={{ status: "unconfirmed", source: "Not published anywhere", note: "Add membership categories and annual subs once the club confirms them." }} as="div" className="mt-10 block max-w-2xl rounded-[var(--radius-md)] bg-sand p-6">
            <h3 className="text-h3">Membership fees</h3>
            <p className="mt-2 text-muted">Membership categories and fees for 2026/27 to be confirmed by the club.</p>
          </Confirm>
        </div>
      </section>

      <section id="find-your-place" aria-labelledby="fyp" className="panel scroll-mt-24 bg-sand">
        <div className="frame section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="fyp" eyebrow="Find your place" title="Where are you starting from?" intro={<p>Answer one question and we’ll show you the right first step.</p>} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><FindYourPlace /></div>
        </div>
      </section>

      <section id="enquire" aria-labelledby="enquire-title" className="section scroll-mt-16">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHead id="enquire-title" eyebrow="Tell us you’re coming" title="A minute now, a welcome on Wednesday." intro={<p>This sends an email to the club, and someone will reply by email. Rather just ask a quick question first? <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="link font-semibold text-ink">Message us on Instagram<span className="sr-only"> (opens in a new tab)</span></a>.</p>} />
            <div className="mt-10"><FactGrid items={trainingFacts().slice(0, 3)} columns={2} /></div>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-white p-6 shadow-[0_1px_0_rgb(13_22_38/0.06)] sm:p-10 lg:col-span-7 lg:col-start-6">
            <Suspense fallback={<EnquiryForm to={contact.email.value} defaultInterest="playing" heading="Your details" />}>
              <EnquiryFormFromQuery to={contact.email.value} defaultInterest="playing" heading="Your details" />
            </Suspense>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Join the club", path: "/membership" }])} />
    </>
  );
}
