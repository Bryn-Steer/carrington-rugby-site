import type { CSSProperties } from "react";
import { Closing } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Lines, Photo } from "@/components/ui";
import { club } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Club history",
  description: "From Shell Carrington RUFC in 1957 to Carrington RUFC today: the story of the Pigs, The Windmill, and a club that refused to fold.",
  path: "/history",
});

/**
 * Source: the club's own history text on its FYB Rugby profile (2023), and
 * Pitchero news (2016) for the league title. Dates are only given where the
 * club has published them.
 */
const chapters = [
  { when: "September 1957", title: "Shell Carrington RUFC", body: "The club was founded as Shell Carrington RUFC. In those early days the Shell social club was thriving, with sports facilities second to none in the area. As well as rugby it was home to football, cricket, badminton and bowls teams." },
  { when: "Losing the ground", title: "The works club closes", body: "As the economic climate changed and fewer people worked for the company, numbers fell and the social club became unprofitable. Shell sold the facilities to Manchester University, who later sold them to Manchester City for their training ground. The players faced a choice: join another club, or keep their own alive." },
  { when: "Two seasons away", title: "Guests of Ashton-on-Mersey", body: "Help came from an unlikely place. Ashton-on-Mersey RUFC, Shell’s nearest club and derby rivals, invited the team to play from their facilities. Shell spent two years as Ashton’s guests and remained grateful, but always wanted their independence back." },
  { when: "Home again", title: "Manchester Road and The Windmill", body: "Behind the scenes, Shell employees and club members worked to secure an unused plot on Shell land. Eventually a cricket field on Manchester Road was converted into a rugby pitch. With no alcohol allowed on Shell property, The Windmill pub opposite became the club’s spiritual home, and its landlords made the players more than welcome." },
  { when: "Close to the end", title: "Montell Carrington RUFC", body: "A shortage of players and changes to the league structure forced the newly named Montell Carrington RUFC out of the league and almost out of existence. A committee was formed to turn things round." },
  { when: "The comeback", title: "Two teams in the league", body: "A strong recruitment drive brought in new players and brought back old friends. For the first time in many years Carrington put two teams in the league, helped by a fixture secretary famous for finding a game by three o’clock after a two o’clock cancellation." },
  { when: "2015/16", title: "League winners", body: "Carrington were confirmed as Division 4 East league winners in May 2016." },
  { when: "Today", title: "Carrington RUFC", body: "Now officially Carrington RUFC, the Pigs are still recruiting, still welcoming, and still driven by the same club spirit that kept the team alive." },
];

export default function HistoryPage() {
  return (
    <>
      <section aria-labelledby="history-title" className="on-dark hero-in relative overflow-hidden bg-midnight pt-32 text-bone sm:pt-40">
        <div className="frame">
          <nav aria-label="Breadcrumb" className="label text-fog">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li aria-hidden="true" className="opacity-50">/</li>
              <li><Link href="/about" className="hover:underline">The club</Link></li>
              <li aria-hidden="true" className="opacity-50">/</li>
              <li aria-current="page">History</li>
            </ol>
          </nav>
          <h1 id="history-title" className="mt-8 text-display">
            <Lines lines={["The Pigs", <span key="v" className="voice text-gold">since {club.founded}.</span>]} />
          </h1>
          <p className="mt-8 max-w-xl text-lede text-fog" data-hero="fade">
            Carrington RUFC has lost its ground, changed its name and nearly folded. It is still here because its people would not let it go.
          </p>
        </div>
        <div className="slant-host mt-16 sm:mt-24">
          <div className="slant-tr relative aspect-[16/9] sm:aspect-[21/8] [--slant-scale:0.25]">
            <div className="absolute inset-0" data-hero="photo">
              <Photo name="squadMono" sizes="100vw" priority focus="50% 55%" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Club timeline" className="on-dark bg-midnight pb-section text-bone">
        <div className="frame">
          <ol className="relative">
            {chapters.map((c, i) => (
              <li key={c.title} className="grid gap-4 border-t border-white/12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10" data-reveal="fade" style={{ "--i": 0 } as CSSProperties}>
                <div className="lg:col-span-3">
                  <p className="label text-gold">{String(i + 1).padStart(2, "0")} · {c.when}</p>
                </div>
                <h2 className="text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[0.9] lg:col-span-5">{c.title}</h2>
                <p className="max-w-lg text-fog lg:col-span-4 lg:pt-2">{c.body}</p>
              </li>
            ))}
          </ol>
          <p className="voice mt-6 max-w-2xl border-t border-white/12 pt-10 text-2xl text-bone">
            This history is the club’s own account. If you have photos, programmes or memories from Shell Carrington’s early years, <Link href="/contact" className="link text-gold">the club would love to hear from you</Link>.
          </p>
        </div>
      </section>

      <Closing photo="maulMono" title={["Be part of", <span key="v" className="voice text-gold">the next chapter.</span>]} secondary={{ href: "/about", label: "About the club" }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "History", path: "/history" }])} />
    </>
  );
}
