import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/PolicyPage";
import { contact, emailHref } from "@/content/club";
import { draftRobots, routeIsLive } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";

/*
 * DRAFT for committee approval (status "draft" in content/routes.ts).
 * Every commitment here is the club's to make; production returns 404 until
 * the committee approves the wording.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Inclusion",
    description: "Carrington RUFC welcomes people from every background. How we expect people to treat each other, adjustments, and how to report discrimination or harassment.",
    path: "/inclusion",
  }),
  ...draftRobots("/inclusion"),
};

const contents = [
  { id: "welcome", label: "Everyone’s welcome" },
  { id: "respect", label: "How we treat each other" },
  { id: "adjustments", label: "Adjustments" },
  { id: "report", label: "Reporting a problem" },
  { id: "more", label: "Find out more" },
];

export default function InclusionPage() {
  if (!routeIsLive("/inclusion")) notFound();
  return (
    <PolicyPage title="Inclusion" path="/inclusion" updated="2026-12-14" review="2027-12-14" contents={contents} draft
      intro={<p>Rugby has a place for every shape, size and background. So does the club.</p>}>
      <h2 id="welcome">Everyone’s welcome</h2>
      <p>
        Carrington RUFC welcomes players, volunteers and supporters whatever their age, disability, ethnicity, religion or belief, sex, gender identity, sexual orientation or background, and whether or not they’ve played before.
      </p>

      <h2 id="respect">How we treat each other</h2>
      <p>
        We expect everyone at the club, on and off the pitch, to treat others with respect and to follow the RFU’s codes of conduct. Discrimination, harassment, bullying and abusive language, including online, aren’t acceptable at the club, and the club will act on them.
      </p>

      <h2 id="adjustments">Adjustments</h2>
      <p>
        If something would make it easier for you to take part, at training, on matchdays or at socials, tell us. We’ll talk it through with you and do what we reasonably can. Information from this website is available in other formats on request (see <a href="/accessibility">Accessibility</a>).
      </p>

      <h2 id="report">Reporting a problem</h2>
      <p>
        If you experience or see discrimination or harassment connected with the club, email <a href={emailHref("Inclusion concern")}>{contact.email.value}</a>, or speak to a member of the committee. You can also use the RFU’s Speak Up process. If it’s about someone’s safety or welfare, see <a href="/safeguarding">Safeguarding</a>.
      </p>

      <h2 id="more">Find out more</h2>
      <p>
        The RFU publishes guidance on equality, diversity and inclusion in rugby union at <a href="https://www.englandrugby.com" rel="noopener noreferrer">englandrugby.com</a>.
      </p>
    </PolicyPage>
  );
}
