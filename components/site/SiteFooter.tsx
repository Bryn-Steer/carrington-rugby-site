import Image from "next/image";
import Link from "next/link";
import { club, contact, footerNavigation, socials, training } from "@/content/club";
import { publishable } from "@/lib/verification";
import { Confirm } from "../Confirm";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-midnight text-bone">
      <div className="frame grid gap-14 pt-20 pb-12 sm:pt-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Image src="/brand/crest.png" alt="" width={72} height={81} className="h-20 w-auto" />
          <p className="voice mt-8 max-w-xs text-[1.9rem] leading-[1.05] text-bone">
            Rugby, and everything that comes with it.
          </p>
          <p className="mt-5 max-w-xs text-fog">
            Grassroots rugby union in Carrington, Greater Manchester. Founded in {club.founded} as {club.foundedAs}.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          {Object.entries(footerNavigation).map(([group, links]) => (
            <div key={group}>
              <h2 className="label text-fog-2 [font-variation-settings:normal]">{group}</h2>
              <ul className="mt-5 space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-bone/90 transition-colors hover:text-gold">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label text-fog-2 [font-variation-settings:normal]">Find us</h2>
          <address className="mt-5 space-y-5 not-italic">
            <Confirm fact={training.venue} as="div">
              <span className="block text-fog">Training</span>
              {training.day.value}s, {training.time.value}
              <br />
              {training.venue.value}, {training.postcode.value}
            </Confirm>
            <Confirm fact={contact.email} as="div">
              <span className="block text-fog">Email</span>
              <a className="link break-all" href={`mailto:${contact.email.value}`}>{contact.email.value}</a>
            </Confirm>
          </address>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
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

      {/* The wordmark, cut by the crest's slant */}
      <div className="slant-host frame" aria-hidden="true">
        <div className="slant-tr flex items-end justify-between gap-4 border-t border-white/10 pt-6 [--slant-scale:0.12]">
          <p className="font-display text-[calc((min(100vw,100rem)-2*var(--spacing-gutter))/2.9)] leading-[0.72] font-bold tracking-[-0.045em] text-bone [font-variation-settings:'wdth'_75,'opsz'_96]">
            Carrington
          </p>
        </div>
      </div>

      <div className="frame flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {club.name}. Affiliated to {club.constituentBody}.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href="/privacy" className="hover:text-bone">Privacy</Link></li>
          <li><Link href="/accessibility" className="hover:text-bone">Accessibility</Link></li>
          <li><Link href="/sitemap.xml" className="hover:text-bone" prefetch={false}>Sitemap</Link></li>
          <li>
            Designed &amp; developed by{" "}
            <a href="https://www.xorify.com" className="text-bone underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-gold" rel="noopener">Xorify</a>.
          </li>
        </ul>
      </div>
    </footer>
  );
}
