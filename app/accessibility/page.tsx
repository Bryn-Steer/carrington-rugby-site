import { PageHeader } from "@/components/blocks";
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
      <PageHeader title={["Accessibility."]} crumbs={[{ href: "/accessibility", label: "Accessibility" }]} intro={<p>We want everyone to be able to use this website.</p>} />
      <section className="pb-[var(--section)]">
        <div className="frame grid lg:grid-cols-12">
          <div className="prose-club mx-auto max-w-3xl lg:col-span-8 lg:col-start-3">
            <p>This website has been designed and built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
            <h2>What we’ve done</h2>
            <p>Text and controls meet AA colour contrast. Every page can be used with a keyboard, with a visible focus indicator and a skip link. The menu holds focus while it is open and closes with the Escape key. Images have text descriptions, headings follow a logical order, and forms explain errors clearly.</p>
            <h2>Motion</h2>
            <p>Animation is used sparingly: headings and photographs fade gently into place as you scroll, and the page never takes over scrolling. Every page is complete without it, and it is switched off entirely if your device asks for reduced motion.</p>
            <h2>Tell us about a problem</h2>
            <p>If you find something on this site that’s hard to use, email <a className="link font-semibold" href={`mailto:${contact.email.value}`}>{contact.email.value}</a> and tell us the page and what went wrong. We’ll do our best to fix it.</p>
          </div>
        </div>
      </section>
    </>
  );
}
