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
  time: { value: "7:00pm – 8:30pm", status: "existing", source: "v1 site (Event1). Start time 7pm matches the club FYB profile", note: "Confirm finish time." } satisfies Fact,
  venue: { value: "Partington Sports Village", status: "unconfirmed", source: "v1 site (Event1)", note: "Sources conflict: the club FYB profile (2023) says Flixton fields, M41 5GJ, and that winter training moves. Hidden in production until the club confirms; the site offers the venue by email instead." } satisfies Fact,
  postcode: { value: "M31 4RB", status: "unconfirmed", source: "v1 site (Event1)", note: "See venue." } satisfies Fact,
  cost: { value: "Free to come and try", status: "existing", source: "v1 site: training nights listed as “Free”", note: "Confirm membership / subs fees before stating any price." } satisfies Fact,
} as const;

/** Whether the training venue may be published, and how to describe it either way. */
export const venueShown = isPublishable(training.venue);
export const trainingWhere = venueShown
  ? `${training.venue.value}, ${training.postcode.value}`
  : "Email us and we’ll send you this week’s venue";

export const matchday = {
  day: { value: "Saturday", status: "existing", source: "v1 site (Event1)" } satisfies Fact,
  kickoff: { value: "Usually 2:00pm or 3:00pm", status: "existing", source: "v1 site says 2:00pm; Pitchero league fixtures kicked off at 3:00pm (2018/19)", note: "Confirm standard kick-off time." } satisfies Fact,
  venue: { value: "Venue confirmed with each fixture", status: "existing", source: "v1 site: “Contact us for location details”", note: "v1 site lists Banky Lane, Sale M33 5SL, which is Ashton on Mersey RUFC's ground. Pitchero lists The Windmill, Manchester Rd, M31 4BD; FYB lists Manchester Road, M31 4DD. Confirm the current home ground before publishing an address." } satisfies Fact,
} as const;

export const contact = {
  email: { value: "carringtonrufc@gmail.com", status: "verified", source: "Club FYB profile (2023)", note: "v1 site used hello@carringtonrugby.com and hello@CarringtonPigs.com. Confirm which mailbox is monitored." } satisfies Fact,
  mainContact: { value: "Adam Brame", status: "unconfirmed", source: "Club FYB profile (2023)" } satisfies Fact,
  phone: { value: "", status: "unconfirmed", source: "v1 site showed a placeholder (0161 123456). Pitchero lists an official's personal mobile, deliberately not republished." } satisfies Fact,
} as const;

export interface SocialLink extends Sourced {
  label: string;
  handle: string;
  href: string;
}

export const socials: SocialLink[] = [
  { label: "Instagram", handle: "@carrington_rufc", href: "https://www.instagram.com/carrington_rufc/", status: "existing", source: "v1 site header" },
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
      "Carrington’s senior side plays league rugby on Saturdays through the season. New players, returning players and old hands all train together and are picked from the same squad.",
    status: "verified" as const,
    source: "Pitchero (Senior: 1st XV); FYB profile: 1 men's team (2023)",
    note: "Confirm current league and division for 2026/27.",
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
