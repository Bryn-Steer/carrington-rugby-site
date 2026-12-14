import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { channels, club, contact, footerNavigation, invitation, socials, training, trainingWhere } from "@/content/club";
import { policyLinks } from "@/content/routes";
import { publishable } from "@/lib/verification";
import { CrestBadge } from "../brand";
import { Confirm } from "../Confirm";
import { Arrow, Photo } from "../ui";
import { MotionToggle } from "./MotionToggle";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Every page ends the same way: a recruitment stage over the squad photo,
 * then the club's footer with the name set large.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-night text-white">
      {/* Become a Pig */}
      <section aria-labelledby="closing" className="mask-in relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 parallax">
          <Photo name="squad" bleed="min(100svh, 900px) * 1.16" focus="50% 40%" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(148_7_9/0.95)_0%,rgb(148_7_9/0.82)_40%,rgb(92_4_6/0.25)_70%,rgb(18_12_13/0.35)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(to_top,var(--color-night),transparent)]" />
        <div className="on-red frame grid gap-10 py-[calc(var(--section)*1.1)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow" data-reveal="">New season. Same welcome.</p>
            <h2 id="closing" className="mt-6 text-display" data-reveal="lines">
              <span className="sr-only">{invitation.title}</span>
              <span aria-hidden="true" data-line=""><span style={i(0)}>Fancy becoming</span></span>
              <span aria-hidden="true" data-line=""><span style={i(1)}>a <span className="text-gold">Pig?</span></span></span>
            </h2>
            <p className="mt-7 max-w-md text-lead text-white/90" data-reveal="" style={i(2)}>
              {invitation.body}
            </p>
            <div className="mt-9 flex flex-wrap gap-3" data-reveal="" style={i(3)}>
              <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                {channels.instagram.label} <Arrow /><span className="sr-only"> (opens Instagram in a new tab)</span>
              </a>
              <a href={channels.email.href} className="btn btn-glass">{channels.email.label}</a>
            </div>
          </div>
          <div className="hidden justify-end text-white lg:col-span-4 lg:flex" data-reveal="" style={i(2)}>
            <CrestBadge size={200} />
          </div>
        </div>
      </section>

      {/* The club's footer */}
      <div className="bg-night-glow">
        <div className="frame">
          <div className="grid gap-12 pt-16 pb-12 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <Image src="/brand/crest.png" alt="" width={64} height={72} className="h-16 w-auto" />
                <p className="leading-none">
                  <span className="block text-[1.9rem] font-extrabold uppercase [font-stretch:64%]">Carrington RUFC</span>
                  <span className="mt-1 block text-[0.6875rem] font-bold tracking-[0.18em] text-gold uppercase">The Pigs · Est. {club.founded}</span>
                </p>
              </div>
              <p className="mt-6 max-w-xs text-small text-mist">
                Grassroots rugby union in Carrington, Greater Manchester. Founded in {club.founded} as {club.foundedAs}.
              </p>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              {Object.entries(footerNavigation).map(([group, links]) => (
                <div key={group}>
                  <h2 className="text-[0.75rem] font-bold tracking-[0.16em] text-gold uppercase">{group}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-small text-white/85 transition-colors hover:text-gold">{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="lg:col-span-3">
              <h2 className="text-[0.75rem] font-bold tracking-[0.16em] text-gold uppercase">Find us</h2>
              <address className="mt-4 space-y-4 text-small not-italic">
                <div>
                  Training {training.day.value}s, {training.time.value}
                  <br />
                  {trainingWhere}.
                </div>
                <Confirm fact={contact.email} as="div">
                  <a className="link break-all" href={channels.email.href}>{channels.email.address}</a>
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
        </div>

        {/* The name, set large */}
        <div aria-hidden="true" className="overflow-hidden select-none">
          <p className="drift-rev frame text-center text-[clamp(5rem,1rem+19vw,19rem)] leading-[0.78] font-extrabold whitespace-nowrap uppercase [font-stretch:62%]">
            <span className="text-red">The</span> <span className="outline-text text-gold">Pigs</span>
          </p>
        </div>

        <div className="frame">
          <div className="flex flex-col gap-3 border-t border-line-dark py-7 text-[0.8125rem] text-mist lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {club.name}. Affiliated to {club.constituentBody}. Designed &amp; developed by{" "}
              <a href="https://www.xorify.com" className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-gold" rel="noopener">Xorify</a>.
            </p>
            <nav aria-label="Policies and legal information">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {policyLinks.map((l) => (
                  <li key={l.path}><Link href={l.path} className="inline-block py-1 transition-colors hover:text-white">{l.path === "/privacy" ? "Privacy" : l.label}</Link></li>
                ))}
                <li><MotionToggle className="py-1" /></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
