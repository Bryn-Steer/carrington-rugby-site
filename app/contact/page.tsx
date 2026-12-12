import { PageHero } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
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
      <PageHero
        title="Get in touch"
        intro={<p>Questions about playing, volunteering, sponsorship or anything else: send a message and someone from the club will reply.</p>}
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section aria-label="Contact details and form" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-4">
            <Confirm fact={contact.email} as="div">
              <h2 className="font-display text-3xl font-extrabold uppercase">Email</h2>
              <a className="link mt-2 inline-block text-lede font-semibold break-all" href={`mailto:${contact.email.value}`}>{contact.email.value}</a>
            </Confirm>
            <Confirm fact={training.venue} as="div">
              <h2 className="font-display text-3xl font-extrabold uppercase">Training</h2>
              <p className="mt-2">
                {training.day.value}s, {training.time.value}
                <br />
                {training.venue.value}, {training.postcode.value}
              </p>
            </Confirm>
            <Confirm fact={matchday.venue} as="div">
              <h2 className="font-display text-3xl font-extrabold uppercase">Matchdays</h2>
              <p className="mt-2">{matchday.day.value}s. {matchday.venue.value}.</p>
            </Confirm>
            <div>
              <h2 className="font-display text-3xl font-extrabold uppercase">Follow the Pigs</h2>
              <ul className="mt-2 space-y-1.5">
                {publishable(socials).map((s) => (
                  <Confirm key={s.label} fact={s} as="li">
                    <a className="link font-semibold" href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}: {s.handle}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Confirm>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t-8 border-navy bg-chalk p-6 sm:p-10 lg:col-span-8">
            <EnquiryForm to={contact.email.value} />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
