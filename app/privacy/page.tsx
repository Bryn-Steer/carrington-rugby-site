import { IntroPaper } from "@/components/blocks";
import { Confirm } from "@/components/Confirm";
import { contact } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "How Carrington RUFC uses the personal information you share through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <IntroPaper title={["Privacy notice."]} crumbs={[{ href: "/privacy", label: "Privacy" }]} intro={<p>What happens to the information you share with Carrington RUFC through this website.</p>} />
      <section className="border-t border-midnight/10 bg-paper py-section">
        <div className="frame grid lg:grid-cols-12">
          <Confirm
            fact={{ status: "existing", source: "Drafted for v2", note: "Plain-language draft. The club committee should review it, and confirm who handles enquiries and how long emails are kept, before launch." }}
            as="div"
            className="prose-club block lg:col-span-7 lg:col-start-4"
          >
            <p>This notice explains what happens to the information you share with Carrington RUFC through this website.</p>
            <h2>What we collect</h2>
            <p>When you send a message using the forms on this site, we receive the details you enter: your name, email address, phone number if you give one, what you’re interested in, and your message. The Find your place guide does not collect or store anything.</p>
            <h2>How we use it</h2>
            <p>We use your details only to reply to your enquiry and, if you join, to help you get involved with the club. We don’t sell your information or use it for marketing.</p>
            <h2>How it reaches us</h2>
            <p>Messages are sent by email to the club’s inbox at {contact.email.value}, which is read by club volunteers. We keep messages only as long as we need them to deal with your enquiry.</p>
            <h2>Cookies and tracking</h2>
            <p>This website does not use advertising or analytics cookies, and it doesn’t track you across other sites.</p>
            <h2>Your rights</h2>
            <p>You can ask to see, correct or delete the information we hold about you at any time by emailing {contact.email.value}. If you’re unhappy with how we’ve handled your information, you can complain to the Information Commissioner’s Office at ico.org.uk.</p>
          </Confirm>
        </div>
      </section>
    </>
  );
}
