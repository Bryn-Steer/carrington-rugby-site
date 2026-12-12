import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Lines } from "@/components/ui";
import { contact, matchday, socials, training } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { publishable } from "@/lib/verification";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Carrington RUFC about playing, volunteering, sponsorship or anything else. Email the club or send a message through the website.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="contact-title" className="hero-in bg-paper pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="frame">
          <nav aria-label="Breadcrumb" className="label text-stone">
            <ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true" className="opacity-50">/</li><li aria-current="page">Contact</li></ol>
          </nav>
          <h1 id="contact-title" className="mt-8 text-display">
            <Lines lines={["Say hello."]} />
          </h1>
          {/* The email address is the hero: the one thing people come here for */}
          <Confirm fact={contact.email} as="div" className="mt-10 block">
            <a href={`mailto:${contact.email.value}`} className="group block border-y-2 border-midnight py-6 sm:py-8" data-hero="fade">
              <span className="label text-stone">Email the club</span>
              <span className="voice mt-3 block text-[clamp(1.9rem,6.4vw,6.2rem)] leading-[1] break-all text-midnight transition-colors group-hover:text-red-deep sm:break-normal">
                {contact.email.value}
              </span>
            </a>
          </Confirm>

          <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <Confirm fact={training.venue} as="div">
              <dt className="label text-stone">Training</dt>
              <dd className="mt-3">{training.day.value}s, {training.time.value}<br />{training.venue.value}, {training.postcode.value}</dd>
            </Confirm>
            <Confirm fact={matchday.venue} as="div">
              <dt className="label text-stone">Matchdays</dt>
              <dd className="mt-3">{matchday.day.value}s. {matchday.venue.value}.</dd>
            </Confirm>
            <div>
              <dt className="label text-stone">Follow the Pigs</dt>
              <dd className="mt-3">
                <ul className="space-y-1.5">
                  {publishable(socials).map((s) => (
                    <Confirm key={s.label} fact={s} as="li">
                      <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}: {s.handle}<span className="sr-only"> (opens in a new tab)</span></a>
                    </Confirm>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="label text-stone">Thinking of joining?</dt>
              <dd className="mt-3"><Link href="/membership" className="link font-semibold">Find your place</Link></dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-label="Send a message" className="on-dark bg-midnight py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="text-bone lg:col-span-4">
            <h2 className="text-title">Or send <span className="voice text-gold">a message.</span></h2>
            <p className="mt-6 text-fog">Questions about playing, volunteering, sponsorship or anything else. Someone from the club will reply.</p>
          </div>
          <div className="on-paper bg-paper p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
