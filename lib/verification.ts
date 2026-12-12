/**
 * Every fact about the club carries a verification status, so that nothing
 * unconfirmed can reach the public site by accident.
 *
 *  - "verified":    published by the club on its own channels (Pitchero, the
 *                   club's FYB Rugby profile) and consistent with other sources.
 *  - "existing":    already published on the v1 site, but not independently
 *                   verified (or newer than / conflicting with other sources).
 *                   Shown publicly, flagged in development.
 *  - "unconfirmed": not published anywhere yet, conflicting, or historical and
 *                   possibly out of date. Hidden from production builds unless
 *                   NEXT_PUBLIC_SHOW_UNCONFIRMED=true.
 *
 * `npm run content:check` lists everything that is not "verified".
 */
export type Verification = "verified" | "existing" | "unconfirmed";

export interface Sourced {
  status: Verification;
  /** Where the fact came from, for the confirmation checklist. */
  source: string;
  /** What needs checking with the club. */
  note?: string;
}

export const isDev = process.env.NODE_ENV !== "production";

export const showUnconfirmed =
  isDev || process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED === "true";

/** Should this item be rendered in the current build? */
export function isPublishable(item: Pick<Sourced, "status">): boolean {
  return item.status !== "unconfirmed" || showUnconfirmed;
}

export function publishable<T extends Pick<Sourced, "status">>(items: readonly T[]): T[] {
  return items.filter(isPublishable);
}
