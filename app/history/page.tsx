import { JoinBand, PageHero } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/ui";
import { club } from "@/content/club";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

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
  {
    when: "September 1957",
    title: "Shell Carrington RUFC",
    body: "The club was founded as Shell Carrington RUFC. In those early days the Shell social club was thriving, with sports facilities second to none in the area. As well as rugby it was home to football, cricket, badminton and bowls teams.",
  },
  {
    when: "Losing the ground",
    title: "The works club closes",
    body: "As the economic climate changed and fewer people worked for the company, numbers fell and the social club became unprofitable. Shell sold the facilities to Manchester University, who later sold them to Manchester City for their training ground. The players faced a choice: join another club, or keep their own alive.",
  },
  {
    when: "Two seasons away",
    title: "Guests of Ashton-on-Mersey",
    body: "Help came from an unlikely place. Ashton-on-Mersey RUFC, Shell’s nearest club and derby rivals, invited the team to play from their facilities. Shell spent two years as Ashton’s guests and remained grateful, but always wanted their independence back.",
  },
  {
    when: "Home again",
    title: "Manchester Road and The Windmill",
    body: "Behind the scenes, Shell employees and club members worked to secure an unused plot on Shell land. Eventually a cricket field on Manchester Road was converted into a rugby pitch. With no alcohol allowed on Shell property, The Windmill pub opposite became the club’s spiritual home, and its landlords made the players more than welcome.",
  },
  {
    when: "Close to the end",
    title: "Montell Carrington RUFC",
    body: "A shortage of players and changes to the league structure forced the newly named Montell Carrington RUFC out of the league and almost out of existence. A committee was formed to turn things round.",
  },
  {
    when: "The comeback",
    title: "Two teams in the league",
    body: "A strong recruitment drive brought in new players and brought back old friends. For the first time in many years Carrington put two teams in the league, helped by a fixture secretary famous for finding a game by three o’clock after a two o’clock cancellation.",
  },
  {
    when: "2015/16",
    title: "League winners",
    body: "Carrington were confirmed as Division 4 East league winners in May 2016.",
  },
  {
    when: "Today",
    title: "Carrington RUFC",
    body: "Now officially Carrington RUFC, the Pigs are still recruiting, still welcoming, and still driven by the same club spirit that kept the team alive.",
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        title={`The Pigs since ${club.founded}`}
        intro={<p>Carrington RUFC has lost its ground, changed its name and nearly folded. It is still here because its people would not let it go.</p>}
        photo="squadLine"
        crumbs={[{ href: "/about", label: "About" }, { href: "/history", label: "History" }]}
      />

      <section aria-label="Club timeline" className="py-section">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <ol className="relative lg:col-span-8">
            {chapters.map((c, i) => (
              <li key={c.title} className="relative grid gap-3 border-l-4 border-navy/15 pb-14 pl-8 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:border-l-0 sm:pl-0">
                <p className="kicker text-scarlet sm:pt-2 sm:text-right">{c.when}</p>
                <div className="sm:border-l-4 sm:border-navy/15 sm:pl-8">
                  <span aria-hidden="true" className={`absolute top-1.5 -left-[11px] size-[18px] sm:left-[calc(11rem+2rem-7px)] ${i === 0 || i === chapters.length - 1 ? "halves" : "bg-navy"}`} />
                  <h2 className="text-heading uppercase">{c.title}</h2>
                  <p className="mt-3 max-w-xl text-slate">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Photo name="lineout" sizes="(min-width: 1024px) 30vw, 100vw" />
              </div>
              <p className="text-sm text-slate">
                This history is based on the club’s own published account. If you have photos, programmes or memories from Shell Carrington’s early years, the club would love to hear from you.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <JoinBand title="Be part of the next chapter." />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "History", path: "/history" }])} />
    </>
  );
}
