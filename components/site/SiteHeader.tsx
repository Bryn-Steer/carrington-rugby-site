"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { contact, menu, navigation, socials, training } from "@/content/club";
import { photos } from "@/content/photos";
import { isPublishable } from "@/lib/verification";
import { Arrow } from "../ui";

/** Routes whose first screen is paper rather than midnight. */
const paperTop = ["/about", "/news", "/contact", "/privacy", "/accessibility", "/volunteer", "/membership"];
/** Routes that already have a form, so the mobile action bar stays away. */
const noActionBar = ["/membership", "/contact", "/volunteer", "/sponsors"];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [actionBar, setActionBar] = useState(false);
  const [active, setActive] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu on navigation (adjust state while rendering).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Compact on scroll; hide when scrolling down, return when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      setHidden(y > 320 && y > last + 2);
      if (y < last - 2) setHidden(false);
      const footer = document.querySelector("footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setActionBar(y > window.innerHeight * 0.85 && !nearFooter);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // The menu as a modal: page behind is inert, focus is held, Escape closes.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const items = [toggle, ...panelRef.current.querySelectorAll<HTMLElement>("a, button")].filter(Boolean) as HTMLElement[];
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      behind.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/about" && pathname === "/history");
  const onPaper = paperTop.some((p) => pathname === p) && !scrolled && !open;
  const showBar = actionBar && !open && !noActionBar.includes(pathname);

  // Concept prototypes bring their own navigation.
  if (pathname.startsWith("/concepts")) return null;

  return (
    <>
      <header
        data-open={open || undefined}
        className={`fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,color] duration-500 ease-[var(--ease-out)] ${
          hidden && !open ? "-translate-y-full" : ""
        } ${open ? "text-bone" : scrolled ? "bg-midnight/95 text-bone backdrop-blur-md" : onPaper ? "text-midnight" : "text-bone"} ${onPaper ? "" : "on-dark"}`}
      >
        <div className={`frame flex items-center gap-4 transition-[height] duration-500 ease-[var(--ease-out)] ${scrolled ? "h-16" : "h-[4.5rem] sm:h-20"}`}>
          <Link href="/" className="group flex shrink-0 items-center gap-3" onClick={close}>
            <Image src="/brand/crest.png" alt="" width={44} height={50} priority className="h-10 w-auto transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-[4deg] sm:h-11" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.4rem] font-bold tracking-[-0.02em] [font-variation-settings:'wdth'_75,'opsz'_36]">Carrington</span>
              <span className="label mt-1 hidden text-[0.62rem] opacity-70 sm:block">Rugby union · Est. 1957</span>
            </span>
            <span className="sr-only">, home page</span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-8">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative py-2 text-[0.95rem] font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/membership"
            onClick={close}
            className="btn-fill ml-auto hidden min-h-11 items-center gap-3 bg-red px-5 text-[0.95rem] font-semibold text-bone [--fill:var(--color-bone)] hover:text-midnight focus-visible:text-midnight sm:inline-flex lg:ml-6"
          >
            Join the club <Arrow className="w-4" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group -mr-2 ml-auto flex min-h-11 cursor-pointer items-center gap-3 px-2 sm:ml-2"
          >
            <span className="label hidden w-[3.2rem] text-right sm:block">{open ? "Close" : "Menu"}</span>
            <span className="sr-only sm:hidden">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-8">
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out)] ${open ? "top-[5px] rotate-[17deg]" : "top-0"}`} />
              <span className={`absolute right-0 h-[1.5px] bg-current transition-all duration-500 ease-[var(--ease-out)] ${open ? "top-[5px] w-full -rotate-[17deg]" : "top-[10px] w-5 group-hover:w-full"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Full-screen menu                                                    */}
      {/* ------------------------------------------------------------------ */}
      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-state={open ? "open" : "closed"}
        inert={!open}
        className="menu-panel on-dark fixed inset-0 z-[60] overflow-y-auto bg-midnight text-bone"
      >
        <div className="frame grid min-h-full gap-10 pt-24 pb-8 sm:pt-28 lg:grid-cols-12 lg:gap-12 lg:pb-10">
          <nav aria-label="Site" className="lg:col-span-7">
            <ol>
              {menu.map((item, i) => (
                <li key={item.href} className="menu-item border-b border-white/10 first:border-t" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={close}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-2.5 sm:gap-6 sm:py-3"
                  >
                    <span className="label w-6 shrink-0 text-fog-2 transition-colors group-hover:text-gold group-aria-[current=page]:text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[clamp(2.3rem,5vw,4.6rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-variation-settings:'wdth'_75,'opsz'_96] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-3">
                      {item.label}
                    </span>
                    <span className="voice ml-auto hidden text-xl text-fog opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
                      {item.note}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-aside flex flex-col gap-8 lg:col-span-5">
            {/* The photo window shares the crest's slant */}
            <div className="slant-host relative hidden aspect-[5/4] lg:block">
              <div className="slant-bl absolute inset-0 overflow-hidden bg-navy [--slant-scale:0.5]">
                {menu.map((item, i) => (
                  <Image
                    key={item.href}
                    src={photos[item.photo].src}
                    alt=""
                    fill
                    sizes="40vw"
                    quality={70}
                    className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out)] ${active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
                    style={{ objectPosition: photos[item.photo].focus }}
                  />
                ))}
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 text-[0.95rem] text-fog">
              {isPublishable(training.venue) ? (
                <div>
                  <dt className="label text-fog-2">Training</dt>
                  <dd className="mt-2 text-bone">{training.day.value}s, {training.time.value}<br />{training.venue.value}</dd>
                </div>
              ) : null}
              <div>
                <dt className="label text-fog-2">Say hello</dt>
                <dd className="mt-2">
                  <a href={`mailto:${contact.email.value}`} className="link break-all text-bone">{contact.email.value}</a>
                  <ul className="mt-2 flex flex-wrap gap-x-4">
                    {socials.filter(isPublishable).map((s) => (
                      <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">{s.label}<span className="sr-only"> (opens in a new tab)</span></a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <Link
              href="/membership"
              onClick={close}
              className="btn-fill group mt-auto flex min-h-16 items-center justify-between bg-red px-6 text-lg font-semibold text-bone [--fill:var(--color-bone)] hover:text-midnight focus-visible:text-midnight"
            >
              Join the club <Arrow />
            </Link>
          </aside>
        </div>
      </div>

      {/* Mobile action bar: one thumb-reach action, out of the way of forms */}
      <div
        aria-hidden={!showBar}
        inert={!showBar}
        className={`fixed inset-x-3 bottom-3 z-50 transition-[transform,opacity] duration-500 ease-[var(--ease-out)] sm:hidden ${showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0"}`}
      >
        <Link href="/membership" className="flex min-h-14 items-center justify-between bg-midnight pr-5 pl-5 text-bone shadow-[0_12px_40px_-12px_rgba(11,19,34,0.6)]">
          <span className="flex flex-col leading-tight">
            <span className="label text-fog">{training.day.value}s · {training.time.value.split(" ")[0]}</span>
            <span className="font-semibold">Come and try rugby</span>
          </span>
          <span className="flex size-10 items-center justify-center bg-red"><Arrow className="w-4" /></span>
        </Link>
      </div>
    </>
  );
}
