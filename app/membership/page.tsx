import { Suspense } from "react";
import { IntroPaper, TrainingTimetable } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquiryFormFromQuery } from "@/components/EnquiryFormFromQuery";
import { FindYourPlace } from "@/components/FindYourPlace";
import { JsonLd } from "@/components/JsonLd";
import { Folio } from "@/components/ui";
import { contact } from "@/content/club";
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
      <IntroPaper
        title={["Join", <span key="v" className="voice text-red-deep">the club.</span>]}
        crumbs={[{ href: "/membership", label: "Join the club" }]}
        intro={<p>Whether you want to play, help out or just be part of it, joining Carrington starts with a message and a Wednesday night.</p>}
      >
        <a href="#enquire" className="group inline-flex items-center gap-3 font-semibold">
          <span className="link">Skip straight to the form</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-y-1">↓</span>
        </a>
      </IntroPaper>

      <section aria-labelledby="fyp" className="border-t border-midnight/10 bg-paper-2 py-section">
        <div className="frame">
          <Folio n="01">Find your place</Folio>
          <h2 id="fyp" className="mt-10 mb-14 max-w-2xl text-heading">Tell us where you’re starting from, and we’ll show you the right first step.</h2>
          <FindYourPlace />
        </div>
      </section>

      <section aria-labelledby="how" className="bg-paper py-section">
        <div className="frame">
          <Folio n="02">How joining works</Folio>
          <h2 id="how" className="sr-only">How joining works</h2>
          <ol className="mt-12 grid border-t border-midnight/15 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-b border-midnight/15 py-10 md:border-b-0 md:pr-10 md:not-first:border-l md:not-first:pl-10" data-reveal="fade">
                <span className="font-display text-[clamp(5rem,9vw,8rem)] leading-[0.8] font-bold text-red [font-variation-settings:'wdth'_100,'opsz'_96]">{i + 1}</span>
                <h3 className="mt-6 text-heading">{s.title}</h3>
                <p className="mt-3 max-w-xs text-stone">{s.body}</p>
              </li>
            ))}
          </ol>
          <Confirm fact={{ status: "unconfirmed", source: "Not published anywhere", note: "Add membership categories and annual subs once the club confirms them." }} as="div" className="mt-12 block max-w-2xl border-l-4 border-gold bg-paper-2 p-6">
            <h3 className="text-2xl">Membership fees</h3>
            <p className="mt-2 text-stone">Membership categories and fees for 2026/27 to be confirmed by the club.</p>
          </Confirm>
        </div>
      </section>

      <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-16 on-dark bg-midnight py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="text-bone lg:col-span-4">
            <Folio n="03" tone="dark">Tell us you’re coming</Folio>
            <h2 id="enquire-title" className="mt-10 text-title">A minute now, <span className="voice text-gold">a welcome on Wednesday.</span></h2>
            <p className="mt-6 text-fog">Someone from the club will reply by email.</p>
            <div className="mt-10"><TrainingTimetable tone="dark" /></div>
          </div>
          <div className="on-paper bg-paper p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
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
