import { JoinBand, PageHero, TrainingFacts } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Photo, SectionHead } from "@/components/ui";
import { training } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Training",
  description: "Rugby training in Partington, Manchester: Wednesday evenings with Carrington RUFC. Beginners welcome, free to come and try. What to bring and what to expect.",
  path: "/training",
});

const firstNight = [
  { title: "Tell us you’re coming", body: "Send a message so someone knows to look out for you. You can turn up unannounced, but it’s nicer to be expected." },
  { title: "Arrive ten minutes early", body: "Introduce yourself to whoever’s setting out cones. You’ll be introduced to the coaches and a few of the squad." },
  { title: "Warm up with everyone", body: "The session starts with a warm-up and handling drills for the whole group. Go at your own pace." },
  { title: "Learn the basics safely", body: "New players work on catching, passing and safe tackle technique, with experienced players helping. No one is thrown into contact." },
  { title: "Stay for a chat", body: "Ask anything you like about the club, matches or kit. Then decide whether you want to come back. Most people do." },
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        title="Training nights"
        intro={<p>Every {training.day.value} evening the squad trains together: beginners, returners and regulars on the same pitch. {training.cost.value}.</p>}
        photo="duskPlayer"
        crumbs={[{ href: "/training", label: "Training" }]}
      />

      <section aria-labelledby="when-where" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead id="when-where" title="When and where" />
            <div className="mt-10"><TrainingFacts /></div>
            <Confirm fact={training.venue} as="div" className="mt-10">
              <a
                className="link font-semibold"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${training.venue.value} ${training.postcode.value}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open {training.venue.value} in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Confirm>
          </div>
          <div className="relative min-h-[26rem] overflow-hidden lg:col-span-5">
            <Photo name="duskCoach" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-labelledby="first-session" className="on-navy bg-navy py-section text-white">
        <div className="frame">
          <SectionHead id="first-session" tone="dark" title="Your first session, step by step">
            <p>Nobody feels ready before their first night. Here’s exactly what happens.</p>
          </SectionHead>
          <ol className="mt-14 grid gap-px bg-white/15 md:grid-cols-5">
            {firstNight.map((s, i) => (
              <li key={s.title} className="bg-navy p-6">
                <span aria-hidden="true" className="font-display text-6xl leading-none font-black text-gold">{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl leading-none font-extrabold uppercase">{s.title}</h3>
                <p className="mt-3 text-sm text-mist">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12"><ButtonLink href="/membership" variant="gold">Tell us you’re coming</ButtonLink></div>
        </div>
      </section>

      <section aria-labelledby="kit" className="py-section">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <SectionHead id="kit" title="What to bring" className="lg:col-span-5">
            <p>You don’t need anything fancy to start. Borrowed boots are fine for your first few weeks.</p>
          </SectionHead>
          <ul className="grid gap-px bg-navy/15 sm:grid-cols-2 lg:col-span-7">
            {[
              ["Boots", "Rugby or football boots. Moulded studs are fine on artificial grass."],
              ["Gum shield", "Essential once you start contact work. Cheap boil-and-bite ones are fine."],
              ["Old kit", "Shorts, a top you don’t mind getting muddy, and long socks."],
              ["Water and layers", "A drink, and something warm for after the session."],
            ].map(([t, d]) => (
              <li key={t} className="bg-white p-6">
                <h3 className="font-display text-2xl font-extrabold uppercase">{t}</h3>
                <p className="mt-2 text-slate">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="safety" className="bg-chalk py-16">
        <div className="frame max-w-3xl">
          <h2 id="safety" className="text-heading uppercase">Playing safely</h2>
          <p className="mt-3 text-slate">
            Carrington follows England Rugby’s guidance on safe contact and concussion. If you have an injury or medical condition, let a coach know before you train. Learn more about{" "}
            <a className="link font-semibold text-navy" href="https://www.englandrugby.com/participation/playing/headcase" target="_blank" rel="noopener noreferrer">
              RFU HeadCase concussion awareness<span className="sr-only"> (opens in a new tab)</span>
            </a>.
          </p>
        </div>
      </section>

      <JoinBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Training", path: "/training" }])} />
    </>
  );
}
