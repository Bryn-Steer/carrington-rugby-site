import type { CSSProperties, ReactNode } from "react";
import { isDev, isPublishable, type Sourced } from "@/lib/verification";

/**
 * Wraps content whose facts are not fully verified.
 *  - "unconfirmed" content is removed from production builds.
 *  - In development, anything not "verified" carries a tooltip explaining what
 *    needs checking. Add ?review to the URL to outline every such item.
 */
export function Confirm({ fact, children, as: Tag = "span", className = "", reveal }: {
  fact: Pick<Sourced, "status" | "source" | "note">;
  children: ReactNode;
  as?: "span" | "div" | "li";
  className?: string;
  /** Reveal on scroll, with this stagger index. */
  reveal?: number;
}) {
  if (!isPublishable(fact)) return null;
  const motion = reveal === undefined ? {} : { "data-reveal": "", style: { "--i": reveal } as CSSProperties };
  if (!isDev || fact.status === "verified") return <Tag className={className || undefined} {...motion}>{children}</Tag>;
  const tip = `Needs club confirmation (${fact.status}). Source: ${fact.source}${fact.note ? `. ${fact.note}` : ""}`;
  return (
    <Tag
      className={className || undefined}
      title={tip}
      data-confirm={fact.status}
      {...motion}
    >
      {children}
    </Tag>
  );
}
