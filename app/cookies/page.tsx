import { PolicyPage } from "@/components/PolicyPage";
import { contact, emailHref } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookies",
  description: "This website sets no cookies and uses no analytics or tracking. The one optional setting it can store, and how we checked.",
  path: "/cookies",
});

const contents = [
  { id: "summary", label: "In short" },
  { id: "what-we-use", label: "What this site stores" },
  { id: "not-used", label: "What we don’t use" },
  { id: "links", label: "Instagram and other links" },
  { id: "hosting", label: "Hosting" },
  { id: "manage", label: "Removing the setting" },
  { id: "checked", label: "How we checked" },
];

export default function CookiesPage() {
  return (
    <PolicyPage
      title="Cookies"
      path="/cookies"
      updated="2026-12-14"
      review="2027-06-14"
      contents={contents}
      intro={<p>This website doesn’t set cookies, track you or use analytics, so there’s no cookie banner to click through.</p>}
    >
      <h2 id="summary">In short</h2>
      <p>
        UK law (the Privacy and Electronic Communications Regulations) covers cookies and any other technology that stores information on your device or reads it from there. Using these technologies needs your consent, unless they fall within a legal exception.
      </p>
      <p>
        This site stores nothing on your device when you visit. There’s one optional setting, which is saved only if you ask for it, and it’s exempt from consent because it does what you asked it to.
      </p>

      <h2 id="what-we-use">What this site stores</h2>
      <div className="table-wrap">
        <table>
          <caption>The only item this site can store on your device</caption>
          <tbody>
            <tr><th scope="row">Name</th><td><code>carrington:motion</code></td></tr>
            <tr><th scope="row">Type</th><td>Local storage (not a cookie), set by this website</td></tr>
            <tr><th scope="row">Purpose</th><td>Saved only when you press <strong>Pause animation</strong>, so the moving banner and turning crest stay still as you move between pages. It holds one word, “paused”, and nothing about you.</td></tr>
            <tr><th scope="row">How long</th><td>Until you press <strong>Play animation</strong> or clear your browser’s data for this site. It’s never sent anywhere.</td></tr>
            <tr><th scope="row">Consent</th><td>Not needed: it’s strictly necessary to provide a feature you’ve asked for.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="not-used">What we don’t use</h2>
      <ul>
        <li>No cookies, first party or third party.</li>
        <li>No analytics or visitor statistics tools, including Google Analytics and Vercel Web Analytics.</li>
        <li>No advertising, tracking pixels, session recording or browser fingerprinting.</li>
        <li>No embedded content from other sites, such as Instagram posts, videos or maps.</li>
        <li>No fonts, scripts or images loaded from other companies’ servers. Everything comes from this website.</li>
      </ul>
      <p>If we ever want to add any of these, we’ll update this page first, and we’ll ask for your consent wherever the law requires it.</p>

      <h2 id="links">Instagram and other links</h2>
      <p>
        Links to Instagram, Facebook, the league and the RFU are ordinary links. Nothing from those sites loads until you click one. Once you’re on their site, their own cookie and privacy notices apply.
        The “Message us on Instagram” buttons open Instagram’s own messaging page for the club’s account.
      </p>

      <h2 id="hosting">Hosting</h2>
      <p>
        The site is hosted by Vercel. During our checks, Vercel set no cookies on the live site. If Vercel’s firewall ever has to check that a visitor is a person rather than a bot, for example during an attack, it can set a short-lived security cookie. That would be strictly necessary to keep the site available, so it’s exempt from consent.
      </p>

      <h2 id="manage">Removing the setting</h2>
      <p>
        Press <strong>Play animation</strong> at the bottom of any page, or clear this site’s data in your browser settings. If your device is set to reduce motion, the site doesn’t animate at all and the button isn’t shown.
      </p>

      <h2 id="checked">How we checked</h2>
      <p>
        On 14 December 2026 we loaded every page of the live site in a fresh browser, used the interactive features, and recorded every cookie, every item of browser storage and every network request. Every request went to this website and nothing was stored. These checks run automatically whenever the website changes.
      </p>
      <p>Questions about this page? Email <a href={emailHref("Cookies")}>{contact.email.value}</a>.</p>
    </PolicyPage>
  );
}
