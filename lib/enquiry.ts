/**
 * Enquiry form model and validation. Pure functions, shared by the form
 * component and unit tests.
 */

export const interests = [
  { value: "playing", label: "Playing rugby" },
  { value: "volunteering", label: "Volunteering" },
  { value: "sponsorship", label: "Sponsorship" },
  { value: "supporting", label: "Supporting or socials" },
  { value: "other", label: "Something else" },
] as const;

export const experienceLevels = [
  { value: "never", label: "I’ve never played" },
  { value: "returning", label: "I’ve played before and want to come back" },
  { value: "experienced", label: "I play regularly" },
] as const;

export type Interest = (typeof interests)[number]["value"];
export type Experience = (typeof experienceLevels)[number]["value"];

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  interest: Interest | "";
  experience: Experience | "";
  message: string;
  consent: boolean;
  /** Honeypot: must stay empty. */
  company: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  experience: "",
  message: "",
  consent: false,
  company: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// UK numbers: optional +44, 10–11 digits once spaces, dashes and brackets are removed.
const PHONE = /^(\+44|0)\d{9,10}$/;

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.name.trim().length < 2) errors.name = "Enter your name.";
  if (!e.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(e.email.trim())) errors.email = "Enter an email address in the format name@example.com.";
  if (e.phone.trim() && !PHONE.test(e.phone.replace(/[\s\-()]/g, ""))) errors.phone = "Enter a UK phone number, like 07700 900123, or leave this blank.";
  if (!e.interest) errors.interest = "Choose what you’re interested in.";
  if (e.interest === "playing" && !e.experience) errors.experience = "Tell us how much rugby you’ve played.";
  if ((e.interest === "other" || e.interest === "sponsorship") && e.message.trim().length < 10) errors.message = "Tell us a little more, in at least 10 characters.";
  if (e.message.length > 2000) errors.message = "Keep your message under 2,000 characters.";
  if (!e.consent) errors.consent = "Tick the box so we can reply to you.";
  return errors;
}

export function isSpam(e: Enquiry) {
  return e.company.trim() !== "";
}

const label = <T extends { value: string; label: string }>(list: readonly T[], v: string) => list.find((i) => i.value === v)?.label ?? v;

export function enquirySubject(e: Enquiry) {
  return `Website enquiry: ${label(interests, e.interest)} (${e.name.trim()})`;
}

export function enquiryBody(e: Enquiry) {
  return [
    `Name: ${e.name.trim()}`,
    `Email: ${e.email.trim()}`,
    e.phone.trim() ? `Phone: ${e.phone.trim()}` : null,
    `Interested in: ${label(interests, e.interest)}`,
    e.interest === "playing" && e.experience ? `Experience: ${label(experienceLevels, e.experience)}` : null,
    "",
    e.message.trim() || "(No message)",
    "",
    "Sent from the Carrington RUFC website.",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function mailtoHref(to: string, e: Enquiry) {
  return `mailto:${to}?subject=${encodeURIComponent(enquirySubject(e))}&body=${encodeURIComponent(enquiryBody(e))}`;
}

/** Read ?interest= and ?experience= safely: only known option values are accepted. */
export function prefillFromQuery(
  interest: string | null,
  experience: string | null,
  fallbackInterest: Interest | "" = "",
): { interest: Interest | ""; experience: Experience | "" } {
  return {
    interest: interests.find((i) => i.value === interest)?.value ?? fallbackInterest,
    experience: experienceLevels.find((e) => e.value === experience)?.value ?? "",
  };
}
