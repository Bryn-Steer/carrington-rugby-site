import type { CSSProperties } from "react";
import { Closing, TrainingTimetable } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Folio, Frame, Lines, Photo, TextLink } from "@/components/ui";
import { training } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Training",
  description: "Rugby training in Partington, Manchester: Wednesday evenings with Carrington RUFC. Beginners welcome, free to come and try. What to bring and what to expect.",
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

export default function TrainingPage() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${training.venue.value} ${training.postcode.value}`)}`;
  return (
    <>
      {/* The headline is the fact itself */}
      <section aria-labelledby="training-title" className="on-dark hero-in relative overflow-hidden bg-midnight pt-32 text-bone sm:pt-40">
        <div className="frame grid gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="label text-fog">
              <ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true" className="opacity-50">/</li><li aria-current="page">Training</li></ol>
            </nav>
            <Confirm fact={training.day} as="div">
              <h1 id="training-title" className="mt-8 text-display">
                <Lines lines={[`${training.day.value}s.`, <span key="v" className="voice text-gold">{training.time.value.replace(" – ", " to ")}.</span>]} />
              </h1>
            </Confirm>
            <p className="mt-8 max-w-lg text-lede text-fog" data-hero="fade">
              Every {training.day.value} evening the squad trains together: beginners, returners and regulars on the same pitch. {training.cost.value}.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" data-hero="fade" style={{ "--i": 1 } as CSSProperties}>
              <ButtonLink href="/membership#enquire" variant="red-on-dark" className="min-w-64">Tell us you’re coming</ButtonLink>
              <Confirm fact={training.venue}>
                <TextLink href={mapsHref} external>Directions to {training.venue.value}</TextLink>
              </Confirm>
            </div>
          </div>
          <div className="slant-host relative hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="slant-tr absolute inset-0 [--slant-scale:0.6]">
              <div className="absolute inset-0" data-hero="photo">
                <Photo name="duskCoach" sizes="34vw" priority focus="50% 40%" />
              </div>
            </div>
          </div>
        </div>
        {/* Mobile and tablet: the same evening, as a slanted strip */}
        <div className="slant-host relative aspect-[4/3] sm:aspect-[16/9] lg:hidden">
          <div className="slant-tr absolute inset-0 [--slant-scale:0.6]">
            <div className="absolute inset-0" data-hero="photo">
              <Photo name="duskCoach" sizes="100vw" focus="50% 30%" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="facts" className="bg-paper py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Folio n="01">The essentials</Folio>
            <h2 id="facts" className="mt-10 text-heading">Everything you need to know, in one place.</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><TrainingTimetable /></div>
        </div>
      </section>

      {/* First night as a sequence on a single line */}
      <section aria-labelledby="first-night" className="on-dark bg-midnight py-section text-bone">
        <div className="frame">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Folio n="02" tone="dark">Your first night</Folio>
              <h2 id="first-night" className="mt-10 text-title" data-reveal="">
                <Lines lines={["Nobody feels ready.", <span key="v" className="voice text-gold">Here’s what happens.</span>]} />
              </h2>
            </div>
          </div>
          <ol className="mt-16 grid gap-px border-t border-white/12 md:grid-cols-5">
            {firstNight.map((s, i) => (
              <li key={s.title} className="relative pt-8 pr-6 pb-4 md:pt-10" data-reveal="fade" style={{ "--i": i } as CSSProperties}>
                <span aria-hidden="true" className="absolute top-[-5px] left-0 size-[9px] bg-gold" />
                <span className="voice text-5xl leading-none text-gold">{i + 1}</span>
                <h3 className="mt-5 text-[1.7rem] leading-[0.95]">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] text-fog">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Kit: a list beside detail photography */}
      <section aria-labelledby="kit" className="bg-paper py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Folio n="03">What to bring</Folio>
            <h2 id="kit" className="mt-10 text-title" data-reveal="">
              <Lines lines={["Nothing", <span key="v" className="voice text-red-deep">fancy.</span>]} />
            </h2>
            <p className="mt-8 max-w-sm text-stone">You don’t need anything new to start. Borrowed boots are fine for your first few weeks.</p>
            <div className="mt-12 grid grid-cols-2 gap-4">
              <Frame name="bootsDetail" sizes="(min-width: 1024px) 20vw, 50vw" box="aspect-[3/4]" focus="38% 60%" />
              <Frame name="ballDetail" sizes="(min-width: 1024px) 20vw, 50vw" box="aspect-[3/4]" delay={140} className="mt-10" />
            </div>
          </div>
          <ol className="self-start border-t border-midnight/15 lg:col-span-6 lg:col-start-7">
            {kit.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-midnight/15 py-7">
                <span aria-hidden="true" className="label pt-2 text-red-deep">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[clamp(1.7rem,2.6vw,2.3rem)] leading-none font-display font-bold [font-variation-settings:'wdth'_75,'opsz'_48]">{t}</h3>
                  <p className="mt-2 text-stone">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="safety" className="border-t border-midnight/10 bg-paper-2 py-16 sm:py-20">
        <div className="frame grid gap-6 lg:grid-cols-12">
          <h2 id="safety" className="text-heading lg:col-span-4">Playing safely</h2>
          <p className="text-stone lg:col-span-7 lg:col-start-6">
            Carrington follows England Rugby’s guidance on safe contact and concussion. If you have an injury or medical condition, let a coach know before you train. Learn more about{" "}
            <a className="link font-semibold text-midnight" href="https://www.englandrugby.com/participation/playing/headcase" target="_blank" rel="noopener noreferrer">
              RFU HeadCase concussion awareness<span className="sr-only"> (opens in a new tab)</span>
            </a>.
          </p>
        </div>
      </section>

      <Closing photo="conesDetail" title={["See you", <span key="v" className="voice text-gold">on Wednesday.</span>]} action={{ href: "/membership#enquire", label: "Tell us you’re coming" }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Training", path: "/training" }])} />
    </>
  );
}
