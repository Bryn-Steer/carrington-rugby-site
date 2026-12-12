import Image from "next/image";
import Link from "next/link";
import { club, contact, footerNavigation, socials, training } from "@/content/club";
import { publishable } from "@/lib/verification";
import { Confirm } from "./Confirm";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-navy relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="halves h-2" />
      <div className="frame grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-4">
            <Image src="/brand/crest.png" alt="" width={72} height={81} className="h-20 w-auto" />
            <span className="font-display text-4xl leading-[0.85] font-extrabold uppercase">
              Carrington
              <span className="block text-2xl text-gold">RUFC</span>
              <span className="sr-only">, home page</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-mist">
            Grassroots rugby union in Carrington, Greater Manchester. Founded in {club.founded} as {club.foundedAs}. Still red, still gold, still the Pigs.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
          {Object.entries(footerNavigation).map(([group, links]) => (
            <div key={group}>
              <h2 className="font-display text-xl font-extrabold text-gold uppercase">{group}</h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/90 hover:text-gold hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-display text-xl font-extrabold text-gold uppercase">Find us</h2>
          <address className="mt-4 space-y-4 not-italic text-white/90">
            <Confirm fact={training.venue} as="div">
              <span className="block font-semibold text-white">Training</span>
              {training.day.value}s, {training.time.value}
              <br />
              {training.venue.value}, {training.postcode.value}
            </Confirm>
            <Confirm fact={contact.email} as="div">
              <span className="block font-semibold text-white">Email</span>
              <a className="link break-all" href={`mailto:${contact.email.value}`}>{contact.email.value}</a>
            </Confirm>
          </address>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
            {publishable(socials).map((s) => (
              <Confirm key={s.label} fact={s} as="li">
                <a href={s.href} className="link font-semibold" rel="noopener noreferrer" target="_blank">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Confirm>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="frame flex flex-col gap-3 py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {club.name}. Affiliated to {club.constituentBody}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy</Link></li>
            <li><Link href="/accessibility" className="hover:text-white hover:underline">Accessibility</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-white hover:underline" prefetch={false}>Sitemap</Link></li>
            <li>Website by <a href="https://xorify.vercel.app" className="hover:text-white hover:underline" rel="noopener">Xorify</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
