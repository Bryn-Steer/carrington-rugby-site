import type { CSSProperties } from "react";
import { FactGrid, PageHeader, trainingFacts } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Eyebrow, Picture, SectionHead, TextLink } from "@/components/ui";
import { contact, training, venueShown } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Training",
  description: "Rugby training near Carrington, Manchester: Wednesday evenings with Carrington RUFC. Beginners welcome, free to come and try. What to bring and what to expect.",
  path: "/training",
});

const firstNight = [
  { title: "Tell us you’re coming", body: "Send a message so someone knows to look out for you. You can turn up unannounced, but it’s nicer to be expected." },
  { title: "Arrive ten minutes early", body: "Introduce yourself to whoever’s setting out cones. You’ll meet the coaches and a few of the squad." },
  { title: "Warm up with everyone", body: "The session starts with a warm-up and handling drills for the whole group. Go at your own pace." },
  { title: "Learn the basics safely", body: "New players work on catching, passing and safe tackle technique, with experienced players helping. No one is thrown into contact." },
  { title: "Stay for a chat", body: "Ask anything you like about the club, matches or kit. Then decide whether you want to come back. Most people do." },
];

const kit = [
  ["Boots", "Rugby or football boots. Moulded studs are fine on artificial grass."],
  ["Gum shield", "Essential once you start contact work. A cheap boil-and-bite one is fine."],
  ["Old kit", "Shorts, a top you don’t mind getting muddy, and long socks."],
  ["Water and layers", "A drink, and something warm for after the session."],
];

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function TrainingPage() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${training.venue.value} ${training.postcode.value}`)}`;
  return (
    <>
      <PageHeader
        title={[`${training.day.value} nights.`]}
        crumbs={[{ href: "/training", label: "Training" }]}
        photo="duskCoach"
        intro={<p>Every {training.day.value} evening the squad trains together: beginners, returners and regulars on the same pitch. {training.cost.value}.</p>}
        actions={
          <>
            <ButtonLink href="/membership#enquire">Tell us you’re coming</ButtonLink>
            {venueShown ? (
              <TextLink href={mapsHref} external>Directions</TextLink>
            ) : (
              <TextLink href={`mailto:${contact.email.value}?subject=${encodeURIComponent("Training venue")}`} external={false}>Ask for this week’s venue</TextLink>
            )}
          </>
        }
      />

      <section aria-label="Training essentials" className="pt-12 lg:pt-16">
        <div className="frame"><FactGrid items={trainingFacts()} /></div>
      </section>

      <div className="h-[var(--section)]" aria-hidden="true" />

      <section aria-labelledby="first-night" className="on-dark bg-night-glow grain mask-in overflow-hidden text-white">
        <div className="frame section">
          <SectionHead id="first-night" layout="split" eyebrow="Your first night" title="Nobody feels ready. Here’s what happens." />
          <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {firstNight.map((s, n) => (
              <li key={s.title} className="border-t border-line-dark py-6" data-reveal="" style={i(n)}>
                <span className="tabular text-small text-gold">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.2rem] leading-snug font-semibold tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-2 text-small text-mist">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="kit" className="section">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHead id="kit" eyebrow="What to bring" title="Nothing fancy." intro={<p>You don’t need anything new to start. Borrowed boots are fine for your first few weeks.</p>} />
            <div className="mt-10 grid grid-cols-2 gap-4">
              <Picture name="bootsDetail" sizes="(min-width: 1024px) 20vw, 50vw" ratio="aspect-[4/5]" focus="38% 60%" />
              <Picture name="ballDetail" sizes="(min-width: 1024px) 20vw, 50vw" ratio="aspect-[4/5]" delay={120} />
            </div>
          </div>
          <ul className="self-start border-t border-line lg:col-span-6 lg:col-start-7">
            {kit.map(([t, d], n) => (
              <li key={t} className="border-b border-line py-6" data-reveal="" style={i(n)}>
                <h3 className="text-h3">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="safety" className="pb-[var(--section)]">
        <div className="frame">
          <div className="grid gap-6 rounded-[var(--radius-lg)] bg-sand p-8 sm:p-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>Safety</Eyebrow>
              <h2 id="safety" className="mt-4 text-h3">Playing safely</h2>
            </div>
            <p className="text-muted lg:col-span-7 lg:col-start-6">
              Carrington follows England Rugby’s guidance on safe contact and concussion. If you have an injury or medical condition, let a coach know before you train. Learn more about{" "}
              <a className="link font-semibold text-ink" href="https://www.englandrugby.com/participation/playing/headcase" target="_blank" rel="noopener noreferrer">
                RFU HeadCase concussion awareness<span className="sr-only"> (opens in a new tab)</span>
              </a>.
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Training", path: "/training" }])} />
    </>
  );
}
