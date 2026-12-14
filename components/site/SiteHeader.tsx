"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { channels, club, menu, navigation, training, venueShown } from "@/content/club";
import { CrestWatermark } from "../brand";
import { Arrow } from "../ui";

/**
 * Every page opens on a dark or scarlet stage, so the header starts
 * transparent with white type and becomes a blurred night bar once the page
 * moves. It steps aside when reading down and returns on the way up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 560 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 560) setHidden(false);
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

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.documentElement.style.overflow = "hidden";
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
      behind.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/about" && pathname === "/history");
  const solid = scrolled && !open;

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`on-dark fixed inset-x-0 top-0 z-[70] text-white transition-[transform,background-color,box-shadow] duration-[450ms] ease-[var(--ease-out)] ${
          hidden && !open ? "-translate-y-full" : ""
        } ${solid ? "bg-night/82 shadow-[0_1px_0_rgb(255_240_230/0.08)] backdrop-blur-xl backdrop-saturate-150" : "bg-[linear-gradient(to_bottom,rgb(18_12_13/0.55),rgb(18_12_13/0))]"}`}
      >
        <div className="frame flex h-[var(--header-h)] items-center gap-6">
          <Link href="/" className="group mr-auto flex shrink-0 items-center gap-3" onClick={close}>
            <Image src="/brand/crest.png" alt="" width={48} height={54} preload className="h-11 w-auto transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-[1.06] lg:h-[3.25rem]" />
            <span className="flex flex-col leading-none">
              <span className="text-[1.35rem] leading-[0.9] font-extrabold tracking-[0.01em] uppercase [font-stretch:66%] lg:text-[1.55rem]">Carrington</span>
              <span className="mt-1 text-[0.6875rem] font-bold tracking-[0.18em] text-gold uppercase">The Pigs · Est. {club.founded}</span>
            </span>
            <span className="sr-only">, home page</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative block px-2.5 py-2 text-[0.8125rem] font-bold tracking-[0.1em] whitespace-nowrap text-white/80 uppercase xl:px-3.5 transition-colors duration-200 hover:text-white aria-[current=page]:text-white"
                  >
                    {item.label}
                    <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-0.5 xl:inset-x-3.5 h-[3px] origin-left scale-x-0 rounded-full bg-gold transition-transform duration-[450ms] ease-[var(--ease-out)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/membership" onClick={close} className="btn btn-gold btn-sm hidden gap-2.5 pr-1.5 sm:inline-flex">
            Join the Pigs
            <span className="grid size-8 place-items-center rounded-full bg-ink text-gold"><Arrow className="size-3.5" /></span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="-mr-1 flex h-11 cursor-pointer items-center gap-3 rounded-full pl-3 transition-colors lg:hidden"
          >
            <span className="text-[0.75rem] font-bold tracking-[0.16em] uppercase" aria-hidden="true">{open ? "Close" : "Menu"}</span>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-transform duration-[450ms] ease-[var(--ease-out)] ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute right-0 h-[2px] rounded-full bg-gold transition-all duration-[450ms] ease-[var(--ease-out)] ${open ? "top-[5px] w-full -rotate-45 bg-white" : "top-[10px] w-4"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile and tablet menu: a scarlet stage that wipes down from the header.
          A disclosure, not a dialog: the Close toggle lives in the header, and
          everything behind the panel is made inert while it is open. */}
      <div
        id="site-menu"
        ref={panelRef}
        data-state={open ? "open" : "closed"}
        inert={!open}
        className="menu-panel on-red bg-red-glow grain fixed inset-0 z-[60] overflow-y-auto text-white lg:hidden"
      >
        <CrestWatermark className="-right-[22%] -bottom-[6%]" size="min(110vw, 620px)" opacity={0.12} />
        <div className="frame flex min-h-full flex-col pt-[calc(var(--header-h)+1rem)] pb-8">
          <nav aria-label="Site">
            <ul>
              {menu.map((item, i) => (
                <li key={item.href} className="menu-item" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-1.5 text-[clamp(2.4rem,9vw,4rem)] leading-[0.95] font-extrabold uppercase [font-stretch:62%] aria-[current=page]:text-gold"
                  >
                    <span className="tabular w-6 text-[0.75rem] font-bold tracking-[0.1em] text-white/55 [font-stretch:100%]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="transition-transform duration-[450ms] ease-[var(--ease-out)] group-hover:translate-x-2">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-item mt-auto pt-10" style={{ "--i": menu.length } as CSSProperties}>
            <div className="border-t border-white/25 pt-6 text-small">
              <p className="text-white/85">
                <span className="font-bold text-gold">Training</span> {training.day.value}s, {training.time.value}{venueShown ? `, ${training.venue.value}` : ""}
              </p>
              <p className="mt-1">
                <a href={channels.email.href} className="link">{channels.email.address}</a>
              </p>
              <p className="mt-1">
                <a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="link">{channels.instagram.label}<span className="sr-only"> (opens in a new tab)</span></a>
              </p>
            </div>
            <Link href="/membership" onClick={close} className="btn btn-gold mt-6 w-full">
              Join the Pigs <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
