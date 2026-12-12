import type { Metadata } from "next";
import { notFound } from "next/navigation";

/**
 * Private creative exploration: three homepage hero and navigation concepts,
 * kept for comparison (see docs/XORIFY-CREATIVE-DIRECTION.md). Available in
 * development only; production builds return 404 and they are never indexed.
 */
export const metadata: Metadata = { title: "Concepts", robots: { index: false, follow: false } };

export default function ConceptsLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return <>{children}</>;
}
