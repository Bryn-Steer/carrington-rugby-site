import { PageHero, TrainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { contact } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join the club",
  description: "Join Carrington RUFC as a player, volunteer or supporter. Come to a free training session on a Wednesday evening and tell us you’re coming.",
  path: "/membership",
});

const steps = [
  { title: "Get in touch", body: "Fill in the form below so the club knows you’re coming. It takes a minute." },
  { title: "Come to training", body: "Try a few Wednesday sessions. There’s no commitment and no cost to come and try." },
  { title: "Register and play", body: "When you’re ready to play matches, the club registers you with the RFU and talks you through membership." },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        title="Join the club"
        intro={<p>Whether you want to play, help out or just be part of it, joining Carrington starts with a message and a Wednesday night.</p>}
        photo="huddle"
        crumbs={[{ href: "/membership", label: "Join the club" }]}
      />

      <section aria-labelledby="how-to-join" className="py-section">
        <div className="frame">
          <SectionHead id="how-to-join" title="How joining works" />
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-navy pt-5">
                <span className="font-display text-5xl leading-none font-black text-scarlet">{i + 1}</span>
                <h3 className="mt-3 text-heading uppercase">{s.title}</h3>
                <p className="mt-2 text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
          <Confirm fact={{ status: "unconfirmed", source: "Not published anywhere", note: "Add membership categories and annual subs once the club confirms them." }} as="div" className="mt-12 max-w-2xl bg-chalk p-6">
            <h3 className="font-display text-2xl font-extrabold uppercase">Membership fees</h3>
            <p className="mt-2 text-slate">Membership categories and fees for 2026/27 to be confirmed by the club.</p>
          </Confirm>
        </div>
      </section>

      <section aria-labelledby="enquire-title" id="enquire" className="bg-chalk py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="enquire-title" title="Tell us you’re coming">
              <p>Someone from the club will reply by email.</p>
            </SectionHead>
            <div className="mt-10"><TrainingFacts compact /></div>
          </div>
          <div className="bg-white p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm to={contact.email.value} defaultInterest="playing" heading="Your details" />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Join the club", path: "/membership" }])} />
    </>
  );
}
