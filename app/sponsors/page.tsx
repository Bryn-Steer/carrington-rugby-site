import { IntroWindow } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Folio, Lines } from "@/components/ui";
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
      <IntroWindow
        title={["Your name on", <span key="v" className="voice text-gold">the red and gold.</span>]}
        crumbs={[{ href: "/sponsors", label: "Sponsors" }]}
        photo="maul"
        focus="40% 50%"
        intro={<p>Grassroots rugby runs on local support. Partnering with Carrington puts your business at the heart of a club with deep roots in the community.</p>}
      />

      {shown.length ? (
        <section aria-labelledby="current" className="bg-paper py-section">
          <div className="frame grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Folio n="01">With thanks to</Folio>
              <h2 id="current" className="sr-only">Our partners</h2>
            </div>
            <ul className="border-t border-midnight/15 lg:col-span-8">
              {shown.map((p) => (
                <Confirm key={p.name} fact={p} as="li" className="grid gap-2 border-b border-midnight/15 py-7 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <span className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-none font-bold [font-variation-settings:'wdth'_75,'opsz'_96]">{p.name}</span>
                  <span className="flex items-baseline gap-6">
                    <span className="label text-stone">{p.role}</span>
                    {p.href ? <a href={p.href} className="link text-sm font-semibold" rel="noopener noreferrer sponsored" target="_blank">Visit<span className="sr-only"> {p.name} (opens in a new tab)</span></a> : null}
                  </span>
                </Confirm>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="options" className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Folio n="02">Ways to partner</Folio>
            <h2 id="options" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Shaped around", <span key="v" className="voice text-red-deep">your budget.</span>]} />
            </h2>
            <p className="mt-8 max-w-sm text-stone">Packages can be shaped around what you want to achieve: visibility, goodwill, or simply backing your local club.</p>
          </div>
          <ol className="border-t border-midnight/15 lg:col-span-6 lg:col-start-7">
            {options.map((o, i) => (
              <li key={o.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-midnight/15 py-8" data-reveal="fade">
                <span className="label pt-2 text-red-deep">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-heading">{o.title}</h3>
                  <p className="mt-3 text-stone">{o.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquire" aria-labelledby="sponsor-form" className="scroll-mt-16 on-dark bg-midnight py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="text-bone lg:col-span-4">
            <Folio n="03" tone="dark">Start a conversation</Folio>
            <h2 id="sponsor-form" className="mt-10 text-title">Let’s talk <span className="voice text-gold">about your business.</span></h2>
            <p className="mt-6 text-fog">Tell us about your business and what you’re looking for. Someone from the committee will reply.</p>
            <div className="mt-12 border-t border-white/12 pt-6">
              <h3 className="label text-fog-2 [font-variation-settings:normal]">Affiliations</h3>
              <ul className="mt-4 space-y-2">
                {affiliations.map((a) => (
                  <li key={a.name}><a className="link" href={a.href} target="_blank" rel="noopener noreferrer">{a.name}<span className="sr-only"> (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="on-paper bg-paper p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm to={contact.email.value} defaultInterest="sponsorship" heading="Sponsorship enquiry" />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Sponsors", path: "/sponsors" }])} />
    </>
  );
}
