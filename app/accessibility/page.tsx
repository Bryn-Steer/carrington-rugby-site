import { PageHero } from "@/components/blocks";
import { contact } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Accessibility",
  description: "Accessibility statement for the Carrington RUFC website.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHero title="Accessibility" crumbs={[{ href: "/accessibility", label: "Accessibility" }]} />
      <section className="py-section">
        <div className="frame prose-club">
          <p>We want everyone to be able to use this website. It has been designed and built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
          <h2 className="uppercase">What we’ve done</h2>
          <p>Text and controls meet AA colour contrast. Every page can be used with a keyboard, with a visible focus indicator and a skip link. Images have text descriptions, headings follow a logical order, and forms explain errors clearly. Animation is kept to a minimum and switched off if your device asks for reduced motion.</p>
          <h2 className="uppercase">Tell us about a problem</h2>
          <p>If you find something on this site that’s hard to use, email <a className="link font-semibold" href={`mailto:${contact.email.value}`}>{contact.email.value}</a> and tell us the page and what went wrong. We’ll do our best to fix it.</p>
        </div>
      </section>
    </>
  );
}
