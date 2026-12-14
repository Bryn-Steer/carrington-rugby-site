import { PolicyPage } from "@/components/PolicyPage";
import { channels, club, contact, emailHref } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "How Carrington RUFC uses personal information connected with this website, email and Instagram messages, your rights, and how to make a data protection complaint.",
  path: "/privacy",
});

const contents = [
  { id: "who", label: "Who we are" },
  { id: "scope", label: "What this notice covers" },
  { id: "collect", label: "What we collect and how" },
  { id: "enquiries", label: "The enquiry forms" },
  { id: "purposes", label: "Purposes and lawful bases" },
  { id: "sharing", label: "Service providers and recipients" },
  { id: "transfers", label: "Information outside the UK" },
  { id: "retention", label: "How long we keep it" },
  { id: "security", label: "Security" },
  { id: "photos", label: "Photographs" },
  { id: "children", label: "Children" },
  { id: "rights", label: "Your rights" },
  { id: "complaints", label: "Complaints" },
  { id: "changes", label: "Changes to this notice" },
];

export default function PrivacyPage() {
  const email = contact.email.value;
  const mail = (subject: string) => <a href={emailHref(subject)}>{email}</a>;
  return (
    <PolicyPage
      title="Privacy notice"
      path="/privacy"
      updated="2026-12-14"
      review="2027-12-14"
      contents={contents}
      intro={<p>What personal information Carrington RUFC receives through this website, what happens to it, and the rights you have over it.</p>}
    >
      <h2 id="who">Who we are</h2>
      <p>
        This website belongs to {club.name} ({club.longName}, “the club”, “we”), an amateur rugby union club in Carrington, Greater Manchester, affiliated to {club.constituentBody}.
        The club decides how the personal information described here is used, which makes it the controller of that information under UK data protection law.
      </p>
      <p>Contact the club about anything in this notice by email at {mail("Privacy")}.</p>
      <p>
        The website is designed, built and maintained for the club by Xorify, a web studio. Xorify looks after the site’s code and hosting, but does not receive or read the messages you send to the club.
      </p>

      <h2 id="scope">What this notice covers</h2>
      <p>This notice covers:</p>
      <ul>
        <li>visits to www.carringtonrugby.com;</li>
        <li>messages you send to the club by email, including through the website’s enquiry forms;</li>
        <li>messages you send to the club’s Instagram account, {channels.instagram.handle};</li>
        <li>photographs of people shown on this website.</li>
      </ul>
      <p>
        It doesn’t cover club membership, subscriptions or player registration, which don’t happen on this website. If you join the club and play, you’ll be registered with the Rugby Football Union, whose own privacy notice explains how it uses your information.
        Other websites we link to, including Instagram, Facebook and league and RFU sites, have their own privacy notices.
      </p>

      <h2 id="collect">What we collect and how</h2>
      <div className="table-wrap">
        <table>
          <caption>Information connected with this website</caption>
          <thead>
            <tr><th scope="col">Information</th><th scope="col">How we get it</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Your name, email address and anything else you write, such as your rugby experience, a phone number or questions</th><td data-label="How we get it">When you email the club, directly or through an enquiry form</td></tr>
            <tr><th scope="row">Your Instagram username, profile and messages</th><td data-label="How we get it">When you message {channels.instagram.handle} on Instagram</td></tr>
            <tr><th scope="row">Technical information: your IP address, browser type, the page requested, the referring page and the time</th><td data-label="How we get it">Automatically, when your browser asks our hosting provider for a page</td></tr>
            <tr><th scope="row">Images of people</th><td data-label="How we get it">Photographs taken at club matches, training and socials</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        We don’t use analytics, advertising or tracking tools, and we don’t set cookies. The <a href="/cookies">cookie notice</a> lists the one optional setting this site can store on your device, and only if you ask it to.
      </p>
      <p>
        The <strong>Find your place</strong> guide on the home page works entirely in your browser. Your answers aren’t sent anywhere or stored. If you follow its suggestion, the link you’re given can carry your choices (for example “playing” and “never played”) so the enquiry form opens with them selected; it never contains your name or contact details.
      </p>

      <h2 id="enquiries">The enquiry forms</h2>
      <p>
        The forms on the membership, volunteering, sponsorship and contact pages don’t send anything to this website. When you press <strong>Send message</strong>, your browser opens your own email app with a message to {email} already written from what you typed. Nothing reaches the club until you press send in your email app, and you can change or delete the message first.
      </p>
      <p>
        Because the message is sent from your own email account, your email provider handles it like any other email you send. This website doesn’t keep a copy, and nobody at the club or Xorify can see what you type into a form before you send it.
      </p>

      <h2 id="purposes">Purposes and lawful bases</h2>
      <div className="table-wrap">
        <table>
          <caption>Why we use your information, and our lawful basis</caption>
          <thead>
            <tr><th scope="col">Purpose</th><th scope="col">Lawful basis</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Replying to your email or Instagram message, and arranging for you to come along to training, volunteer or talk about sponsorship</th><td data-label="Lawful basis">Legitimate interests: running the club and answering the people who contact it. Where you’re asking about joining or sponsoring, also steps you’ve asked us to take before any agreement.</td></tr>
            <tr><th scope="row">Delivering web pages and keeping the site secure</th><td data-label="Lawful basis">Legitimate interests: providing a working, secure website.</td></tr>
            <tr><th scope="row">Showing photographs of club rugby and socials on this website</th><td data-label="Lawful basis">Legitimate interests: showing what the club is like to people who might join or support it. You can object at any time (see <a href="#photos">Photographs</a>).</td></tr>
            <tr><th scope="row">Dealing with a data protection request or complaint, and keeping a record of it</th><td data-label="Lawful basis">Legal obligation.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        We don’t use your information for marketing. If you’d like to hear about club news, follow us on Instagram; we won’t add you to a mailing list because you sent an enquiry.
        Please don’t include health or other sensitive information in an enquiry unless it’s needed (for example, an injury a coach should know about before your first session). If you do, we use it only for that purpose.
      </p>

      <h2 id="sharing">Service providers and recipients</h2>
      <p>We don’t sell or rent personal information. These organisations are involved in running the website and the club’s accounts:</p>
      <div className="table-wrap">
        <table>
          <caption>Who else is involved</caption>
          <thead>
            <tr><th scope="col">Organisation</th><th scope="col">What it does</th><th scope="col">Its role</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Vercel Inc.</th><td data-label="What it does">Hosts the website and delivers its pages. Processes technical information about each visit.</td><td data-label="Its role">Processor, under Vercel’s data processing addendum. Vercel is also a controller of limited service data under its own privacy notice.</td></tr>
            <tr><th scope="row">Xorify</th><td data-label="What it does">Designs, builds and maintains the website and its hosting configuration. Can see hosting logs while they exist.</td><td data-label="Its role">Acts for the club. Doesn’t receive enquiries.</td></tr>
            <tr><th scope="row">Google</th><td data-label="What it does">Provides the club’s email account ({email}), where your emails are received and stored.</td><td data-label="Its role">Provides the service under Google’s own terms and privacy policy.</td></tr>
            <tr><th scope="row">Meta Platforms</th><td data-label="What it does">Runs Instagram, where any message you send to {channels.instagram.handle} is held.</td><td data-label="Its role">An independent controller under Instagram’s own terms and privacy policy.</td></tr>
            <tr><th scope="row">GitHub</th><td data-label="What it does">Stores the website’s source code.</td><td data-label="Its role">Holds no information about visitors or enquiries.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        We may share information when the law requires it, or with the Rugby Football Union or {club.constituentBody} where that’s needed for rugby governance or safeguarding.
      </p>

      <h2 id="transfers">Information outside the UK</h2>
      <p>
        We can’t promise that information stays in the UK. Vercel’s main processing facilities are in the United States, and its network delivers pages from locations around the world. Vercel says it protects transfers using the UK Addendum to the EU standard contractual clauses and is certified under the UK Extension to the EU–US Data Privacy Framework.
        Google and Meta also store data in the United States and elsewhere, under the safeguards described in their own privacy policies.
      </p>

      <h2 id="retention">How long we keep it</h2>
      <ul>
        <li><strong>Emails and Instagram messages</strong> are kept while they’re needed to deal with your enquiry and anything that follows from it, such as arranging your first training session. Once they’re no longer needed, they’re deleted.</li>
        <li><strong>Hosting logs</strong>, which include IP addresses, are kept by Vercel for one day under the website’s current hosting plan.</li>
        <li><strong>Data protection requests and complaints</strong> are kept for as long as needed to show how they were handled.</li>
        <li><strong>Photographs</strong> stay on the website while they’re in use, unless someone in them asks us to remove them.</li>
      </ul>

      <h2 id="security">Security</h2>
      <p>
        The website has no database, no user accounts and no forms that send information to it. Every page is served over an encrypted connection (HTTPS), with security headers that stop other sites from embedding it or loading scripts into it.
        Email isn’t end-to-end encrypted, so please don’t send anything by email that you wouldn’t want read in transit, such as passwords or bank details. The club will never ask for them.
      </p>

      <h2 id="photos">Photographs</h2>
      <p>
        Photographs on this website show the club’s players and supporters at matches, training and socials. If you’re in a photo and would rather not be, or you have a concern about any image on this site or the club’s social media, email {mail("Photo on the website")} with the page and a short description of the photo. We’ll look into every request, and you have the right to object to the use of your image.
      </p>

      <h2 id="children">Children</h2>
      <p>
        This website is written for adults. The club currently runs a senior men’s team. If you’re under 18 and interested in rugby, please ask a parent or carer to contact the club with you. For anything to do with a child’s welfare, see <a href="/safeguarding">Safeguarding</a>.
      </p>

      <h2 id="rights">Your rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>ask for a copy of the personal information we hold about you;</li>
        <li>ask us to correct information that’s wrong or incomplete;</li>
        <li>ask us to delete your information;</li>
        <li>ask us to restrict how we use it;</li>
        <li>object to our use of it where we rely on legitimate interests, including the use of photographs;</li>
        <li>in some cases, ask for a copy in a format you can pass to someone else.</li>
      </ul>
      <p>
        To use any of these rights, email {mail("Data protection request")}. It’s free. We may ask you to confirm who you are before we act, and we’ll reply within one month. If your request is complex, the law allows up to two further months, and we’ll tell you if we need them.
      </p>

      <h2 id="complaints">Complaints</h2>
      <p>
        If you’re unhappy with how the club has handled your personal information, please tell us first so we can put it right. Email {mail("Data protection complaint")} and say what happened and what you’d like us to do. You don’t need to use a particular form or wording.
      </p>
      <p>
        We’ll acknowledge your complaint within 30 days of receiving it, look into it without undue delay, keep you updated, and tell you the outcome.
      </p>
      <p>
        You can also complain to the Information Commissioner’s Office (ICO), the UK’s data protection regulator, at <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer">ico.org.uk/make-a-complaint</a> or on 0303 123 1113. The ICO usually expects you to raise the complaint with the club first.
      </p>

      <h2 id="changes">Changes to this notice</h2>
      <p>
        We’ll update this notice when the website or the way the club uses personal information changes, and change the date at the top of the page. This version replaces the notice published when the site launched in December 2026.
      </p>
    </PolicyPage>
  );
}
