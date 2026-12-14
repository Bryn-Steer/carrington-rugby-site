import { PolicyPage } from "@/components/PolicyPage";
import { channels, contact, emailHref } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Accessibility statement",
  description: "How accessible the Carrington RUFC website is, what we’ve tested, known limitations, and how to ask for help or another format.",
  path: "/accessibility",
});

const contents = [
  { id: "commitment", label: "Our aim" },
  { id: "status", label: "How accessible this site is" },
  { id: "features", label: "Features" },
  { id: "motion", label: "Motion and animation" },
  { id: "limitations", label: "Known limitations" },
  { id: "help", label: "Getting help or another format" },
  { id: "testing", label: "How we tested" },
  { id: "law", label: "Legal background" },
];

export default function AccessibilityPage() {
  const mail = <a href={emailHref("Accessibility")}>{contact.email.value}</a>;
  return (
    <PolicyPage
      title="Accessibility statement"
      path="/accessibility"
      updated="2026-12-14"
      review="2027-06-14"
      contents={contents}
      intro={<p>We want everyone to be able to find out about the Pigs, whatever device they use and however they use it.</p>}
    >
      <h2 id="commitment">Our aim</h2>
      <p>
        This statement covers www.carringtonrugby.com. The website aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, the standard most widely used in the UK.
      </p>

      <h2 id="status">How accessible this site is</h2>
      <p>
        <strong>We believe the site meets WCAG 2.2 AA in the areas we’ve tested, but it hasn’t had a full independent audit or testing with disabled users, so we don’t claim full conformance.</strong>
        Automated checks and our own manual checks found no failures on any page. Known limitations are listed below.
      </p>

      <h2 id="features">Features</h2>
      <ul>
        <li>Every page works with a keyboard alone. A “Skip to content” link is the first thing you reach, and the item you’re on is always clearly outlined.</li>
        <li>Pages use proper headings, landmarks and lists, so screen readers can move around them easily. Every page has one main heading.</li>
        <li>Text and controls meet AA colour contrast. Results and league positions never rely on colour alone.</li>
        <li>Photographs have text descriptions; purely decorative images and repeated decorative text are hidden from screen readers.</li>
        <li>The site works when zoomed to 400% and on screens 320 pixels wide, without scrolling sideways, in portrait or landscape.</li>
        <li>The mobile menu can be opened and closed with the keyboard, closes with Escape, keeps focus inside it while open, and returns you to the menu button when it closes.</li>
        <li>The header slides away as you scroll down and comes back as soon as you scroll up or move keyboard focus into it, and it never covers the item you’re on.</li>
        <li>Forms have visible labels, say which fields are optional, and list any problems at the top with links to each field. Nothing is timed.</li>
        <li>Tables of fixtures, results and the league table have proper headings.</li>
        <li>Links that open in a new tab say so to screen readers.</li>
        <li>Without JavaScript, every page’s text, photographs and links still work, including the full list of pages at the foot of each page. The mobile menu button and the Find your place guide need JavaScript.</li>
      </ul>

      <h2 id="motion">Motion and animation</h2>
      <ul>
        <li>Headings and photographs ease into place as you scroll, and some photos drift slightly. The page never takes over scrolling.</li>
        <li>The moving banner on the home page and the turning crest ring can be stopped with <strong>Pause animation</strong>, next to the banner and at the bottom of every page. The choice is remembered as you move around the site.</li>
        <li>Match scores count up when they appear; screen readers hear only the final score.</li>
        <li>If your device is set to reduce motion, the site switches animation off completely.</li>
        <li>Nothing flashes.</li>
      </ul>

      <h2 id="limitations">Known limitations</h2>
      <ul>
        <li><strong>Instagram.</strong> “Message us on Instagram” opens Instagram, which we don’t control and which needs an Instagram account. Email is always offered alongside it.</li>
        <li><strong>The enquiry forms</strong> open your own email app to send your message. If you don’t use an email app, email the address shown beside each form instead.</li>
        <li><strong>Other websites</strong> we link to, such as the league’s results pages, have their own accessibility.</li>
        <li><strong>Screen reader testing</strong> has so far used VoiceOver on a Mac. We haven’t yet tested with NVDA or JAWS on Windows, or VoiceOver on an iPhone, and the site hasn’t yet been tested by disabled people (see How we tested).</li>
      </ul>

      <h2 id="help">Getting help or another format</h2>
      <p>
        If you find something hard to use, or you need information from this site in another format such as large print or plain text, email {mail}. Tell us the page, what you were trying to do and what happened. You can also <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer">message us on Instagram<span className="sr-only"> (opens in a new tab)</span></a>.
      </p>
      <p>The club is run by volunteers. We’ll do our best to help and to fix problems you tell us about.</p>

      <h2 id="testing">How we tested</h2>
      <p>The site was last tested on 14 December 2026, by Xorify, which built it. Every page was checked as follows:</p>
      <ul>
        <li>automated testing with axe-core against WCAG 2.2 A and AA rules, at desktop and mobile widths;</li>
        <li>Google Lighthouse accessibility audits;</li>
        <li>keyboard-only use of the menus, forms, Find your place guide and every link;</li>
        <li>zoom and reflow at 200% and 400%, and at 320 pixels wide;</li>
        <li>the reduced-motion setting, pausing animation, and browsing with JavaScript turned off;</li>
        <li>a screen reader walk-through of the main journeys (the menus, home page, fixtures and league table, joining and contact forms, the moving banner and its pause button, and the policy pages), reading what Chrome passes to screen readers such as VoiceOver: each item’s role, name and state, in reading order and in keyboard order, at desktop and mobile sizes;</li>
        <li>the same journeys with VoiceOver turned on, in Safari on a Mac, at desktop and mobile widths. Xorify moved through each page using VoiceOver’s own keyboard commands (reading in order, and jumping by heading, link, form control and table) and recorded what VoiceOver announced.</li>
      </ul>
      <p>
        The first walk-through found one problem, which we fixed: a heading on the home page was announced without the gaps between its sentences. The VoiceOver testing confirmed that fix and found no further problems: headings, menus, tables, form labels, error messages, the Find your place guide and the pause button were all announced clearly. Automated checks run again whenever the website changes. This testing was done by the team that built the site. It isn’t an independent audit, and it isn’t testing by disabled people who use screen readers every day. We plan to test with NVDA on Windows and VoiceOver on iPhone, and to ask disabled users for feedback, before the next review of this statement.
      </p>

      <h2 id="law">Legal background</h2>
      <p>
        The club isn’t a public sector body, so the Public Sector Bodies (Websites and Mobile Applications) Accessibility Regulations 2018 don’t apply to this website. We follow WCAG 2.2 AA because it’s the right thing to do, and as part of the club’s duty under the Equality Act 2010 to make reasonable adjustments for disabled people.
      </p>
    </PolicyPage>
  );
}
