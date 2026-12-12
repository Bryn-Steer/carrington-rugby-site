"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/club";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu when the route changes (React's "adjust state on prop change" pattern).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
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
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/about" && pathname === "/history");
  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,box-shadow] duration-200 ${
        solid ? "bg-navy shadow-[0_1px_0_rgba(255,255,255,0.08)]" : "bg-gradient-to-b from-navy/70 to-transparent"
      }`}
    >
      <div className="frame flex h-18 items-center gap-6 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image src="/brand/crest.png" alt="" width={46} height={52} className="h-11 w-auto lg:h-13" priority />
          <span className="font-display text-2xl leading-[0.85] font-extrabold uppercase [font-variation-settings:'opsz'_40]">
            Carrington
            <span className="block text-base font-bold text-gold">Rugby club</span>
            <span className="sr-only">, home page</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative block px-3 py-2 font-display text-xl font-bold uppercase [font-variation-settings:'opsz'_40] after:absolute after:inset-x-3 after:bottom-0.5 after:h-[3px] after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/membership"
          className="ml-auto hidden min-h-12 items-center bg-gold px-5 font-display text-xl font-extrabold uppercase text-navy transition-colors [font-variation-settings:'opsz'_40] hover:bg-white sm:inline-flex lg:ml-2"
        >
          Join the club
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="ml-auto flex size-12 items-center justify-center sm:ml-0 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-4 w-7">
            <span className={`absolute left-0 h-[3px] w-full bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-[3px] w-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-[3px] w-full bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-navy lg:hidden"
      >
        <nav aria-label="Mobile" className="frame flex min-h-full flex-col pt-6 pb-10">
          <ul className="border-t border-white/15">
            {[{ href: "/", label: "Home" }, ...navigation].map((item) => (
              <li key={item.href} className="border-b border-white/15">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex items-center justify-between py-3.5 font-display text-4xl font-extrabold uppercase aria-[current=page]:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/membership"
            className="mt-8 flex min-h-14 items-center justify-center bg-gold font-display text-2xl font-extrabold uppercase text-navy"
          >
            Join the club
          </Link>
          <div aria-hidden="true" className="halves mt-auto h-2 w-full" />
        </nav>
      </div>
    </header>
  );
}
