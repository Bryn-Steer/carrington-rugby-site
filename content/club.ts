import { isPublishable, type Sourced } from "@/lib/verification";

/**
 * Core club facts. Sources:
 *  - Pitchero club site: https://www.pitchero.com/clubs/carrington1 (data mostly 2015–2019)
 *  - FYB Rugby club profile (written by the club, Sept 2023): https://www.fybrugby.com/members/carrinngtonrufc
 *  - v1 website (this repository, `main` branch / legacy/), live at www.carringtonrugby.com
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.carringtonrugby.com").replace(/\/$/, "");

export const club = {
  name: "Carrington RUFC",
  longName: "Carrington Rugby Union Football Club",
  nickname: "The Pigs",
  founded: 1957,
  foundedAs: "Shell Carrington RUFC",
  colours: { primary: "#FF0000", secondary: "#FCE105", label: "Red and gold" },
  constituentBody: "Cheshire RFU",
  area: "Carrington, Partington and the wider Trafford area of Greater Manchester",
} as const;

export interface Fact extends Sourced {
  value: string;
}

export const training = {
  day: { value: "Wednesday", status: "verified", source: "Club FYB profile (2023): “Wednesdays @ 7pm”; v1 site (Event1) agrees" } satisfies Fact,
  time: { value: "7:00pm – 8:30pm", status: "existing", source: "v1 site (Event1). Start time 7pm matches the club FYB profile and the club’s Instagram (7 Jul 2026)", note: "Confirm finish time: the 2026 pre-season post said 7:00pm – 8:00pm." } satisfies Fact,
  venue: { value: "Partington Sports Village", status: "unconfirmed", source: "v1 site (Event1)", note: "Sources conflict. The club’s Instagram (7 Jul 2026) put pre-season training at Flixton Fields, opposite The John Alker, M41 6QY; the FYB profile (2023) also says Flixton fields and that winter training moves. Nothing confirms where training is this winter, so this stays hidden in production and the site offers the venue by email." } satisfies Fact,
  postcode: { value: "M31 4RB", status: "unconfirmed", source: "v1 site (Event1)", note: "See venue." } satisfies Fact,
  cost: { value: "Free to come and try", status: "existing", source: "v1 site: training nights listed as “Free”", note: "Confirm membership / subs fees before stating any price." } satisfies Fact,
} as const;

/** Whether the training venue may be published, and how to describe it either way. */
export const venueShown = isPublishable(training.venue);
export const trainingWhere = venueShown
  ? `${training.venue.value}, ${training.postcode.value}`
  : "Message us and we’ll send you this week’s venue";

export const matchday = {
  day: { value: "Saturday", status: "verified", source: "NOWIRUL 2026/27 fixtures: every league match is on a Saturday" } satisfies Fact,
  kickoff: { value: "Confirmed with each fixture", status: "verified", source: "Club Instagram matchday posts 2026/27: 2:15pm for recent home games, 2:45pm on the opening day, 3:00pm away at Stockport" } satisfies Fact,
  /** Stated only because the club's posts show it; see content/fixtures.ts for each match. */
  recentHomeKickoff: { value: "2:15pm", status: "verified", source: "Club Instagram: home games on 21 Nov, 28 Nov and 12 Dec 2026 all kicked off at 2:15pm" } satisfies Fact,
  venue: { value: "Home games at Trafford MV, Finny Bank Road, Sale, M33 6LR", status: "verified", source: "Club Instagram, 24 Sep 2026: new ground share with Trafford MV; every home matchday post since gives Trafford MV (posts say “Finny Bank Lane”; the postal address is Finny Bank Road)" } satisfies Fact,
} as const;

export const contact = {
  email: { value: "carringtonrufc@gmail.com", status: "verified", source: "Confirmed by the club on 14 Dec 2026 as its preferred address for all enquiries (also on the club’s FYB profile, 2023)" } satisfies Fact,
  mainContact: { value: "Adam Brame", status: "unconfirmed", source: "Club FYB profile (2023)" } satisfies Fact,
  phone: { value: "", status: "unconfirmed", source: "v1 site showed a placeholder (0161 123456). Pitchero lists an official's personal mobile, deliberately not republished." } satisfies Fact,
} as const;

const instagramHandle = "carrington_rufc";

/**
 * The two ways to reach the club, used everywhere on the site. Change an
 * address or the wording here and every page, form and footer follows.
 */
export const channels = {
  email: {
    label: "Email the club",
    address: contact.email.value,
    href: `mailto:${contact.email.value}`,
    useFor: "For general enquiries, membership, sponsorship and anything more formal.",
  },
  instagram: {
    label: "Message us on Instagram",
    handle: `@${instagramHandle}`,
    /** Instagram's own link for opening a direct message to the account. */
    href: `https://ig.me/m/${instagramHandle}`,
    profile: `https://www.instagram.com/${instagramHandle}/`,
    useFor: "For quick questions, training, or finding out what it’s like to join the Pigs.",
  },
} as const;

/** A mailto link with a subject line, e.g. for "Training venue". */
export const emailHref = (subject?: string) => (subject ? `${channels.email.href}?subject=${encodeURIComponent(subject)}` : channels.email.href);

/** The shared invitation, used in the closing band on every page. */
export const invitation = {
  title: "Fancy becoming a Pig?",
  body: "Whether you’ve played for years or never picked up a rugby ball, we’d love to hear from you. Drop us an email or send us a message on Instagram.",
} as const;

export interface SocialLink extends Sourced {
  label: string;
  handle: string;
  href: string;
}

export const socials: SocialLink[] = [
  { label: "Instagram", handle: channels.instagram.handle, href: channels.instagram.profile, status: "verified", source: "v1 site header; account active, posting 2026/27 matchday news (checked 14 Dec 2026)" },
  { label: "Facebook", handle: "CRUFCpigs", href: "https://www.facebook.com/CRUFCpigs/", status: "verified", source: "Pitchero club site" },
  { label: "X", handle: "@Carringtonrufc", href: "https://x.com/Carringtonrufc", status: "unconfirmed", source: "Pitchero club site", note: "Check the account is still active." },
];

export const officials = [
  { role: "Chairman", name: "Stuart Brame", shortName: "Stuart", status: "verified", source: "Pitchero officials list; v1 site “Stuart – Chairman”" },
  { role: "Captain", name: "Alex", shortName: "Alex", status: "unconfirmed", source: "v1 About page", note: "Confirm full name and season. Hidden in production until confirmed." },
  { role: "Vice-captain", name: "Tom", shortName: "Tom", status: "unconfirmed", source: "v1 About page", note: "Confirm full name and season. Hidden in production until confirmed." },
] as const satisfies readonly (Sourced & { role: string; name: string; shortName: string })[];

export const honours = [
  { season: "2015/16", title: "League winners, Division 4 East", status: "verified", source: "Pitchero news, 14 May 2016: “Its Official, Div 4 East League Winners”" },
] as const satisfies readonly (Sourced & { season: string; title: string })[];

export const teams = [
  {
    slug: "first-xv",
    name: "Senior men’s XV",
    short: "1st XV",
    description:
      "Carrington’s senior side plays in NOWIRUL Division 5 East on Saturdays, with home games at Trafford MV. New players, returning players and old hands all train together and are picked from the same squad.",
    status: "verified" as const,
    source: "Pitchero (Senior: 1st XV); FYB profile: 1 men's team (2023); NOWIRUL 2026/27 Division 5 East",
  },
];

/** Header links on desktop. */
export const navigation = [
  { href: "/about", label: "The club" },
  { href: "/teams", label: "Teams" },
  { href: "/training", label: "Training" },
  { href: "/fixtures", label: "Fixtures" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

/** The mobile menu: every main page. */
export const menu = [
  { href: "/about", label: "The club" },
  { href: "/teams", label: "Teams" },
  { href: "/training", label: "Training" },
  { href: "/fixtures", label: "Fixtures and results" },
  { href: "/news", label: "News" },
  { href: "/community", label: "Community" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNavigation = {
  Club: [
    { href: "/about", label: "About the club" },
    { href: "/history", label: "Club history" },
    { href: "/teams", label: "Teams" },
    { href: "/news", label: "News" },
  ],
  Play: [
    { href: "/membership", label: "Join the club" },
    { href: "/training", label: "Training" },
    { href: "/fixtures", label: "Fixtures and results" },
  ],
  "Get involved": [
    { href: "/community", label: "Community" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/sponsors", label: "Sponsors and partners" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

/** Club traditions, from the club's published history and news. */
export const traditions = [
  { title: "The Windmill", when: "Since the Manchester Road years", body: "With no alcohol allowed on Shell property, The Windmill pub opposite the Manchester Road pitch became the club’s spiritual home, and its landlords made the players welcome." },
  { title: "Unders v Overs", when: "End of season", body: "The end-of-season match between the club’s younger and older players. Scores get settled, bragging rights get decided, and the Unders took it in 2017." },
  { title: "Christmas night out", when: "December", body: "The squad scrubs up and digs out its loudest Christmas jumpers for the club’s festive night out." },
];

/** Ways into the club for players. */
export const pathways = [
  { title: "New to rugby", body: "You’ll learn to pass, catch, tackle and ruck safely before you’re asked to play a game. Experienced players look after you in drills." },
  { title: "Coming back", body: "Played at school, university or another club years ago? The skills return faster than you think. Train at your own pace and build towards Saturdays." },
  { title: "Experienced players", body: "New to the area or looking for a club that enjoys its rugby? Come to training, meet the captain, and you could be playing within weeks, subject to RFU registration." },
];
