import type { Sourced } from "@/lib/verification";
import type { PhotoKey } from "./photos";

export type Block = { type: "p"; text: string } | { type: "h2"; text: string };

export interface Article extends Sourced {
  slug: string;
  title: string;
  /** Short SEO-friendly description, also used as the standfirst. */
  summary: string;
  category: "Joining" | "Club life" | "Results" | "From the archive";
  date: string; // ISO
  author: string;
  image?: PhotoKey;
  body: Block[];
}

export const articles: Article[] = [
  {
    slug: "your-first-rugby-session",
    title: "Why your first rugby session is easier than you think",
    summary: "Thinking about trying rugby in Manchester but not sure you’re ready? Here’s what actually happens at your first session with Carrington.",
    category: "Joining",
    date: "2026-02-12",
    author: "Carrington RUFC",
    image: "maul",
    status: "existing",
    source: "v1 site, /blog-single",
    note: "v1 byline was “Bryn Steer”. Confirm the club is happy to publish under its own name.",
    body: [
      { type: "p", text: "Starting something new can feel like a big step, especially when it involves sport. Rugby has a reputation for being physical, competitive and sometimes intimidating. If you’re thinking about joining a rugby club in Manchester for the first time, it’s completely normal to feel unsure." },
      { type: "p", text: "At Carrington we see this every week. New players arrive expecting pressure, judgement, or a level of fitness they might not have. What they actually find is something very different." },
      { type: "h2", text: "You don’t need experience to start" },
      { type: "p", text: "One of the biggest misconceptions about rugby is that you need to know how to play before you join a club. It’s the opposite. Most players learn by doing, not by arriving fully prepared." },
      { type: "p", text: "Sessions are designed to help you ease into the game. You’ll be guided through simple drills, basic movement patterns and team activities that build confidence over time. Nobody expects perfection. The focus is on learning and enjoying it." },
      { type: "h2", text: "Training works for every level" },
      { type: "p", text: "Sessions are built around mixed-ability groups, so you’ll train alongside players at every stage, from complete beginners to experienced members. You progress at your own pace while still being part of the session. Coaches and players are there to help, not to judge." },
      { type: "h2", text: "Fitness comes with time" },
      { type: "p", text: "Plenty of people think they need to get fit before joining a rugby club. In reality, fitness comes from training consistently. You don’t need to arrive in peak condition. You just need to show up, and your strength, stamina and confidence will follow." },
      { type: "h2", text: "What your first session will feel like" },
      { type: "p", text: "You’ll be welcomed straight away, introduced to a few players, and talked through the session step by step. There’s no pressure to perform and nothing to prove. The hardest part is usually turning up the first time. After that, it’s just rugby with good people." },
    ],
  },
  {
    slug: "no-experience-no-problem",
    title: "No experience? No problem. How we welcome new players",
    summary: "Never played, or not played for years? How Carrington makes the first few weeks straightforward for new and returning rugby players in Manchester.",
    category: "Joining",
    date: "2026-02-12",
    author: "Carrington RUFC",
    image: "duskCoach",
    status: "existing",
    source: "v1 site, /blog-single2",
    body: [
      { type: "p", text: "Joining a new sports club can feel daunting. You might be wondering whether you’re fit enough, experienced enough, or even the right sort of person to play rugby. At Carrington, we’ve built our approach around removing those barriers." },
      { type: "h2", text: "A club that welcomes beginners" },
      { type: "p", text: "Some rugby environments can feel exclusive. We’ve taken a different approach: we welcome players of all backgrounds, fitness levels and experience. Whether you’ve never played or you’re coming back after years away, you’ll be supported from your first session." },
      { type: "h2", text: "Your first visit, kept simple" },
      { type: "p", text: "When you arrive you’ll be greeted by coaches and members who remember what it felt like to be new. You’ll be introduced to the session in a clear, relaxed way, with no pressure to keep up. Take it at your own pace." },
      { type: "h2", text: "Learning step by step" },
      { type: "p", text: "Training builds confidence gradually. You’ll learn the basics through simple, structured activities that make the game easy to understand, and your ability grows with your confidence." },
      { type: "h2", text: "A team that backs you" },
      { type: "p", text: "Culture matters more than anything at a rugby club. At Carrington that means respect, encouragement and inclusion. Questions are welcome, mistakes are part of learning, and everyone is there to improve and enjoy the game together." },
    ],
  },
  {
    slug: "more-than-rugby",
    title: "More than rugby: how the Pigs became a proper community",
    summary: "Players join Carrington for the rugby and stay for the people. Why a small Manchester club has become part of so many members’ lives.",
    category: "Club life",
    date: "2026-02-12",
    author: "Carrington RUFC",
    image: "summerSocial",
    status: "existing",
    source: "v1 site, /blog-single3",
    body: [
      { type: "p", text: "Rugby is at the heart of Carrington, but it isn’t the only reason people stay. Across Manchester there are plenty of clubs focused purely on performance. Carrington has grown into something broader: a place where rugby and community meet." },
      { type: "h2", text: "A club built around people" },
      { type: "p", text: "The focus isn’t only on results. It’s on people. Every member, from the newest player to the longest-serving, shapes the atmosphere of the club, and that creates a sense of belonging that goes well beyond training nights." },
      { type: "h2", text: "Connections beyond the pitch" },
      { type: "p", text: "Many of the strongest friendships at the club are made off the pitch: the conversations after training, the away-day trips, the socials. The club becomes part of your routine, your social life and your support network." },
      { type: "h2", text: "Good for your head as well as your body" },
      { type: "p", text: "Rugby gives you more than fitness. Being part of a team brings routine, accountability and a sense of purpose. Plenty of our players joined to get fit and stayed because of what the club did for their wellbeing." },
    ],
  },
  {
    slug: "from-watching-to-training",
    title: "From “I’ll just watch” to “see you at training”",
    summary: "Almost every Carrington player started out hesitant. Why waiting until you feel ready rarely works, and what to do instead.",
    category: "Joining",
    date: "2026-02-12",
    author: "Carrington RUFC",
    image: "lineout",
    status: "existing",
    source: "v1 site, /blog-single4 (introduction only)",
    note: "The v1 article repeated the body of “Your first rugby session”. The body has been rewritten from its introduction and needs the author’s review.",
    body: [
      { type: "p", text: "Lots of people who think about joining a rugby club never take the first step. They tell themselves they’ll watch first, wait until they feel ready, or come along at some point in the future." },
      { type: "p", text: "We’ve seen this pattern many times at Carrington. Almost every current player started with some hesitation." },
      { type: "h2", text: "Ready is something you become" },
      { type: "p", text: "Nobody feels ready before their first session. The confidence people are waiting for is usually built by training, not before it. That’s why our sessions start with the basics and mix new players in with experienced ones from the first night." },
      { type: "h2", text: "Watching is welcome too" },
      { type: "p", text: "If you’d genuinely prefer to see a session or a match first, come along and say hello. Just know that most people who come to watch end up wishing they’d brought their boots." },
      { type: "h2", text: "Make it one Wednesday" },
      { type: "p", text: "Pick a Wednesday, tell us you’re coming, and turn up. That’s the whole commitment. Everything after that is up to you." },
    ],
  },
  {
    slug: "league-winners-2016",
    title: "League winners: Division 4 East, 2015/16",
    summary: "Carrington were confirmed as Division 4 East champions at the end of the 2015/16 season.",
    category: "From the archive",
    date: "2016-05-14",
    author: "Carrington RUFC",
    image: "squad",
    status: "verified",
    source: "Pitchero news, 14 May 2016: “Its Official, Div 4 East League Winners”",
    body: [
      { type: "p", text: "In May 2016 it became official: Carrington finished the 2015/16 season as Division 4 East league winners." },
      { type: "p", text: "It remains one of the proudest seasons in the club’s recent history, and a reminder of what a small club with a strong spirit can achieve." },
    ],
  },
  {
    slug: "family-funday-2015",
    title: "Family Funday for the Willow Rose Fund",
    summary: "In July 2015 the club held a Family Funday to raise money for the Willow Rose Fund, part of Muscular Dystrophy UK.",
    category: "From the archive",
    date: "2015-07-18",
    author: "Carrington RUFC",
    image: "summerSocial",
    status: "verified",
    source: "Pitchero news and sponsor listing: “Carrington Family Funday 18th July 2015 — raising money for the Willow Rose Fund”",
    note: "Photo is from a later summer social, not the 2015 Funday. Replace with a Funday photo if one exists.",
    body: [
      { type: "p", text: "On 18 July 2015 Carrington held a Family Funday, raising money for the Willow Rose Fund, a family fund run with Muscular Dystrophy UK." },
      { type: "p", text: "Community days like this are part of what the club has always been about: rugby people, their families and their friends coming together for something bigger than a match." },
    ],
  },
  {
    slug: "unders-v-overs",
    title: "Unders v Overs: the club’s own battle royale",
    summary: "The end-of-season Unders v Overs match has been a Carrington tradition, with the scores settled and the bragging rights decided for another year.",
    category: "From the archive",
    date: "2018-05-04",
    author: "Carrington RUFC",
    image: "tackle",
    status: "verified",
    source: "Pitchero news 2015, 2017, 2018: “Unders v Overs”, “The Pigs Annual Under’s v Overs”",
    note: "Confirm whether the fixture still runs each year before promoting it as current.",
    body: [
      { type: "p", text: "Every end of season, the club splits in two: the younger players against the older ones. The Unders v Overs fixture has been settling arguments at Carrington since at least 2015." },
      { type: "p", text: "In May 2017 the club’s report called it a fantastic end-of-season game, with the Unders stealing the victory." },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatArticleDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }).format(new Date(`${iso}T12:00:00Z`));
}
