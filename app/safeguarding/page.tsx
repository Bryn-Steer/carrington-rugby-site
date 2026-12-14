import { PolicyPage } from "@/components/PolicyPage";
import { contact, emailHref } from "@/content/club";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Safeguarding",
  description: "How to report a safeguarding or welfare concern connected with Carrington RUFC or rugby union: emergency numbers, the RFU Safeguarding Team and local services.",
  path: "/safeguarding",
});

const contents = [
  { id: "emergency", label: "In an emergency" },
  { id: "rugby", label: "A concern connected with rugby" },
  { id: "local", label: "Local and national services" },
  { id: "club", label: "Telling the club" },
  { id: "behaviour", label: "Behaviour and misconduct" },
  { id: "photos", label: "Photos and social media" },
  { id: "resources", label: "RFU safeguarding resources" },
];

const ext = { rel: "noopener noreferrer" };

export default function SafeguardingPage() {
  return (
    <PolicyPage
      title="Safeguarding"
      path="/safeguarding"
      updated="2026-12-14"
      review="2027-06-14"
      contents={contents}
      intro={<p>Everyone in rugby shares responsibility for keeping people safe. If you’re worried about someone’s safety or welfare, this page tells you who to contact.</p>}
    >
      <h2 id="emergency">In an emergency</h2>
      <p className="callout">
        <strong>If someone is in immediate danger, call 999.</strong> For a non-emergency police matter, call 101.
      </p>

      <h2 id="rugby">A concern connected with rugby</h2>
      <p>
        If you’re worried about the safety or welfare of a child, or of an adult at risk, in connection with rugby union, including at or around Carrington RUFC, report it to the Rugby Football Union’s Safeguarding Team. You don’t have to be sure that something is wrong; the RFU asks people to share concerns rather than decide for themselves whether abuse is happening.
      </p>
      <ul>
        <li><strong>Online:</strong> use the RFU Safeguarding Referral Form, linked from the RFU’s <a href="https://www.englandrugby.com/run/safeguarding/sharing-concerns" {...ext}>Sharing Concerns</a> page.</li>
        <li><strong>Email:</strong> <a href="mailto:safeguarding@rfu.com">safeguarding@rfu.com</a></li>
        <li><strong>Phone:</strong> the RFU safeguarding line, 0208 831 6655. It isn’t staffed, so leave a message and a member of the team will get back to you.</li>
      </ul>
      <p>
        Reports to the RFU Safeguarding Team are handled under the RFU’s own procedures, which treat concerns with an appropriate level of confidentiality.
      </p>

      <h2 id="local">Local and national services</h2>
      <ul>
        <li><strong>A child in Trafford:</strong> <a href="https://www.trafford.gov.uk/children-young-people-and-families/safeguarding-and-social-care/report-concern-about-child" {...ext}>report a concern to Trafford Council’s Children’s First Response</a>.</li>
        <li><strong>An adult in Trafford:</strong> <a href="https://www.trafford.gov.uk/adult-social-care/reporting-concern-about-adult/report-concern-about-adult" {...ext}>report a concern about an adult to Trafford Council</a>.</li>
        <li><strong>NSPCC helpline</strong>, for adults worried about a child: 0808 800 5000.</li>
        <li><strong>Childline</strong>, for anyone under 19: 0800 1111.</li>
      </ul>

      <h2 id="club">Telling the club</h2>
      <p>
        The club hasn’t yet published a named safeguarding contact on this website. Until it does, please use the RFU routes above for any safeguarding concern, especially anything confidential.
      </p>
      <p>
        For a general welfare question that isn’t confidential, you can email the club at <a href={emailHref("Welfare")}>{contact.email.value}</a>. Please don’t use Instagram messages for safeguarding concerns.
      </p>

      <h2 id="behaviour">Behaviour and misconduct</h2>
      <p>
        Everyone involved in rugby union in England, including players, coaches, volunteers and spectators, is expected to follow the RFU’s rules and codes of conduct. If you have a concern about unacceptable behaviour or misconduct that isn’t a safeguarding matter, you can raise it with the club by email, or through the RFU’s Speak Up process, described on the RFU’s <a href="https://www.englandrugby.com/run/safeguarding/sharing-concerns" {...ext}>Sharing Concerns</a> page.
      </p>

      <h2 id="photos">Photos and social media</h2>
      <p>
        If you’re worried about a photograph or post on this website or the club’s social media, email <a href={emailHref("Photo or post concern")}>{contact.email.value}</a> with a link or a short description. If it involves a child, or you think someone may be at risk, also report it to the RFU Safeguarding Team.
      </p>

      <h2 id="resources">RFU safeguarding resources</h2>
      <ul>
        <li><a href="https://www.englandrugby.com/run/safeguarding" {...ext}>RFU safeguarding</a>: policies, guidance for parents and volunteers, and advice for children.</li>
        <li><a href="https://www.englandrugby.com/run/safeguarding/safeguarding-adults" {...ext}>Safeguarding adults in rugby union</a>: the RFU’s policy for everyone aged 18 and over.</li>
        <li><a href="https://www.englandrugby.com/run/safeguarding/contact-the-rfu-safeguarding-team" {...ext}>Contact the RFU Safeguarding Team</a>.</li>
      </ul>
    </PolicyPage>
  );
}
