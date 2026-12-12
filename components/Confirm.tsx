import type { ReactNode } from "react";
import { isDev, isPublishable, type Sourced } from "@/lib/verification";

/**
 * Wraps content whose facts are not fully verified.
 *  - "unconfirmed" content is removed from production builds.
 *  - In development, anything not "verified" gets a dashed gold outline and a
 *    tooltip explaining what needs checking, so reviewers can see it at a glance.
 */
export function Confirm({ fact, children, as: Tag = "span", className = "" }: {
  fact: Pick<Sourced, "status" | "source" | "note">;
  children: ReactNode;
  as?: "span" | "div" | "li";
  className?: string;
}) {
  if (!isPublishable(fact)) return null;
  if (!isDev || fact.status === "verified") return <Tag className={className}>{children}</Tag>;
  const tip = `Needs club confirmation (${fact.status}). Source: ${fact.source}${fact.note ? `. ${fact.note}` : ""}`;
  return (
    <Tag
      className={`${className} outline-2 outline-dashed outline-offset-2 ${fact.status === "unconfirmed" ? "outline-scarlet" : "outline-[#c79500]"}`}
      title={tip}
      data-confirm={fact.status}
    >
      {children}
    </Tag>
  );
}
