import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/PolicyPage";
import { channels, club, contact, emailHref } from "@/content/club";
import { draftRobots, routeIsLive } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";

/*
 * DRAFT for committee approval (status "draft" in content/routes.ts).
 * Production builds return 404 until the committee approves the wording and
 * the route is marked published.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Website terms",
    description: "The terms for using the Carrington RUFC website: accuracy of fixtures and information, links, the club crest and photographs, and liability.",
    path: "/terms",
  }),
  ...draftRobots("/terms"),
};

const contents = [
  { id: "about", label: "About these terms" },
  { id: "use", label: "Using the website" },
  { id: "accuracy", label: "Fixtures and information" },
  { id: "links", label: "Links to other sites" },
  { id: "ip", label: "Crest, photos and content" },
  { id: "enquiries", label: "Messages to the club" },
  { id: "availability", label: "Availability" },
  { id: "liability", label: "Liability" },
  { id: "law", label: "Law" },
  { id: "changes", label: "Changes and contact" },
];

export default function TermsPage() {
  if (!routeIsLive("/terms")) notFound();
  return (
    <PolicyPage
      title="Website terms"
      path="/terms"
      updated="2026-12-14"
      review="2027-12-14"
      contents={contents}
      draft
      intro={<p>The ground rules for using this website. They’re short, and they don’t affect your legal rights.</p>}
    >
      <h2 id="about">About these terms</h2>
      <p>
        This website is run by {club.name} (“the club”, “we”). It was designed and built for the club by Xorify. By using the site you agree to these terms. If you don’t agree, please don’t use it.
      </p>
      <p>
        These terms cover the website only. Club membership, subscriptions, playing, volunteering and sponsorship are arranged separately with the club, on terms agreed at the time, and aren’t bought or agreed through this website. How we use personal information is explained in the <a href="/privacy">privacy notice</a>.
      </p>

      <h2 id="use">Using the website</h2>
      <p>You’re welcome to read, share and link to any page. Please don’t:</p>
      <ul>
        <li>use the site in a way that breaks the law or harms anyone;</li>
        <li>try to get unauthorised access to the site, its hosting or any connected account, or interfere with how it works;</li>
        <li>send the club spam, abusive messages or anything that contains malicious code;</li>
        <li>copy the site in bulk with automated tools, or pretend to be the club.</li>
      </ul>

      <h2 id="accuracy">Fixtures and information</h2>
      <p>
        We keep the site up to date, but it’s run by volunteers. Fixtures, kick-off times and venues can change at short notice, and league results and tables come from the league’s own website. Before travelling to a match, check the latest details with the club or on its Instagram account, {channels.instagram.handle}.
      </p>
      <p>Information on the site is general. It isn’t professional advice, including medical or fitness advice.</p>

      <h2 id="links">Links to other sites</h2>
      <p>We link to sites we think are useful, such as Instagram, the league and the RFU. We don’t control them and aren’t responsible for their content or how they use your information.</p>

      <h2 id="ip">Crest, photos and content</h2>
      <p>
        The club’s name, crest and branding belong to the club. Photographs on the site belong to the club or to the photographers who took them, and are used with permission. Unless we say otherwise, you may not use the crest, photographs or other content for commercial purposes, or in a way that suggests the club endorses you, without our written permission. Sharing a link or a screenshot for personal, non-commercial use is fine.
      </p>
      <p>
        League tables and results belong to their publishers and are shown with their source. If you think something on this site uses your work without permission, or you’d like a photo of you removed, email <a href={emailHref("Content on the website")}>{contact.email.value}</a>.
      </p>

      <h2 id="enquiries">Messages to the club</h2>
      <p>
        The enquiry forms open your own email app with a message to the club. Sending one doesn’t create a membership, booking or any other agreement. Please keep messages honest and courteous.
      </p>

      <h2 id="availability">Availability</h2>
      <p>The site is free to use. We can’t promise it will always be available or free of errors, and we may change or remove pages at any time.</p>

      <h2 id="liability">Liability</h2>
      <p>
        We’re not responsible for any loss caused by relying on information on this site that turns out to be out of date or incorrect, or by the site being unavailable, except where the law says we can’t exclude that responsibility. Nothing in these terms limits or excludes liability for death or personal injury caused by negligence, for fraud, or for anything else that can’t lawfully be limited or excluded, and nothing affects your statutory rights.
      </p>

      <h2 id="law">Law</h2>
      <p>These terms are governed by the law of England and Wales. If you live elsewhere in the UK, you can also bring proceedings in your home courts.</p>

      <h2 id="changes">Changes and contact</h2>
      <p>
        We may update these terms and will change the date at the top of the page when we do. Questions? Email <a href={emailHref("Website terms")}>{contact.email.value}</a>.
      </p>
    </PolicyPage>
  );
}
