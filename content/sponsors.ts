import type { Sourced } from "@/lib/verification";

export interface Partner extends Sourced {
  name: string;
  role: string;
  href?: string;
}

/**
 * None of these can be confirmed as current partners, so all are
 * "unconfirmed" and hidden from production builds until the club confirms
 * them (and supplies logos and permission to display them).
 */
export const partners: Partner[] = [
  { name: "Xamax", role: "Shirt sponsor", status: "unconfirmed", source: "Name visible on the front of match shirts in club photography", note: "Confirm company name, website, logo files and permission." },
  { name: "Whittakers Fish & Chips", role: "Front row sponsor", status: "unconfirmed", source: "Pitchero sponsors list (historical)", note: "Confirm the sponsorship is current." },
  { name: "Hartford Preschool", role: "Sponsor of the backs", href: "http://www.hartfordpreschool.co.uk", status: "unconfirmed", source: "Pitchero sponsors list (historical)", note: "Confirm the sponsorship is current." },
  { name: "Sport England", role: "Funding partner", status: "unconfirmed", source: "Logo shown in the v1 site partner strip", note: "Only display if the club has received Sport England funding and has permission to use the mark." },
];

export const affiliations = [
  { name: "Cheshire RFU", href: "https://www.cheshirerfu.co.uk", status: "verified" as const, source: "Pitchero affiliations" },
  { name: "RFU HeadCase", href: "https://www.englandrugby.com/participation/playing/headcase", status: "verified" as const, source: "Pitchero affiliations (concussion awareness)" },
];
