"use client";

import { useSearchParams } from "next/navigation";
import { prefillFromQuery, type Interest } from "@/lib/enquiry";
import { EnquiryForm } from "./EnquiryForm";

/**
 * The enquiry form, pre-filled from ?interest= and ?experience= (as linked
 * from Find your place). Only known option values are accepted. Render it
 * inside <Suspense> with a plain <EnquiryForm> as the fallback.
 */
export function EnquiryFormFromQuery({ to, defaultInterest = "", heading }: { to: string; defaultInterest?: Interest | ""; heading?: string }) {
  const params = useSearchParams();
  const { interest, experience } = prefillFromQuery(params.get("interest"), params.get("experience"), defaultInterest);
  return <EnquiryForm key={`${interest}-${experience}`} to={to} defaultInterest={interest} defaultExperience={experience} heading={heading} />;
}
