import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { club, contact, footerNavigation, socials, training } from "@/content/club";
import { publishable } from "@/lib/verification";
import { Confirm } from "../Confirm";
import { Arrow, Picture } from "../ui";

/**
 * The closing invitation and the footer share one dark panel, so every page
 * ends in a single, continuous piece rather than two stacked blocks.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="pb-[var(--inset)]">
      <div className="panel on-dark bg-navy text-white">
        {/* Closing invitation */}
        <section aria-labelledby="closing" className="frame grid gap-10 pt-[var(--section)] pb-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24">
          <div className="lg:col-span-6">
            <p className="eyebrow" data-reveal="">Come and try</p>
            <h2 id="closing" className="mt-5 max-w-[16ch] text-h2" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
              Bring your boots on a Wednesday night.
            </h2>
            <p className="mt-5 max-w-md text-lead text-mist" data-reveal="" style={{ "--i": 2 } as CSSProperties}>
              New players, returners, volunteers and supporters are all welcome. Tell us you’re coming and someone will look out for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal="" style={{ "--i": 3 } as CSSProperties}>
              <Link href="/membership" className="btn btn-red">Join the club <Arrow /></Link>
              <Link href="/training" className="btn btn-glass">Training details</Link>
            </div>
          </div>
          <Picture name="squad" sizes="(min-width: 1024px) 40vw, 100vw" ratio="aspect-[16/10]" className="lg:col-span-6" />
        </section>

        <div className="frame">
          <div className="grid gap-12 border-t border-line-dark pt-14 pb-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Image src="/brand/crest.png" alt="" width={56} height={63} className="h-14 w-auto" />
              <p className="mt-6 max-w-xs text-small text-mist">
                Grassroots rugby union in Carrington, Greater Manchester. Founded in {club.founded} as {club.foundedAs}.
              </p>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              {Object.entries(footerNavigation).map(([group, links]) => (
                <div key={group}>
                  <h2 className="text-small text-mist">{group}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-small text-white/90 transition-colors hover:text-white hover:underline hover:underline-offset-4">{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="lg:col-span-3">
              <h2 className="text-small text-mist">Find us</h2>
              <address className="mt-4 space-y-4 text-small not-italic">
                <Confirm fact={training.venue} as="div">
                  {training.day.value}s, {training.time.value}
                  <br />
                  {training.venue.value}, {training.postcode.value}
                </Confirm>
                <Confirm fact={contact.email} as="div">
                  <a className="link break-all" href={`mailto:${contact.email.value}`}>{contact.email.value}</a>
                </Confirm>
              </address>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-small" aria-label="Social media">
                {publishable(socials).map((s) => (
                  <Confirm key={s.label} fact={s} as="li">
                    <a href={s.href} className="link" rel="noopener noreferrer" target="_blank">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Confirm>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-line-dark py-7 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {club.name}. Affiliated to {club.constituentBody}.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link></li>
              <li><Link href="/accessibility" className="transition-colors hover:text-white">Accessibility</Link></li>
              <li><Link href="/sitemap.xml" className="transition-colors hover:text-white" prefetch={false}>Sitemap</Link></li>
              <li>
                Designed &amp; developed by{" "}
                <a href="https://www.xorify.com" className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white" rel="noopener">Xorify</a>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
