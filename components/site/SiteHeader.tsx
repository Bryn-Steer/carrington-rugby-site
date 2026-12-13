"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { contact, menu, navigation, training } from "@/content/club";
import { isPublishable } from "@/lib/verification";
import { Arrow } from "../ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu on navigation (adjust state while rendering).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // A hairline once the page moves; step aside when reading down, return on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 480 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 480) setHidden(false);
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

  // Close the mobile menu if the window grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // The menu as a modal: the page behind is inert, focus is held, Escape closes.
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

  return (
    <>
      <header
        className={`sticky top-0 z-[70] transition-[transform,background-color,box-shadow] duration-[420ms] ease-[var(--ease-out)] ${
          hidden && !open ? "-translate-y-full" : ""
        } ${scrolled || open ? "bg-paper/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl backdrop-saturate-150" : "bg-paper"}`}
      >
        <div className="frame flex h-[var(--header-h)] items-center gap-6">
          <Link href="/" className="group mr-auto flex shrink-0 items-center gap-3" onClick={close}>
            <Image src="/brand/crest.png" alt="" width={44} height={50} priority className="h-10 w-auto transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04] lg:h-11" />
            <span className="flex flex-col leading-none">
              <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">Carrington RUFC</span>
              <span className="mt-1 text-[0.75rem] text-muted">Rugby union since 1957</span>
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
                    className="rounded-full px-3.5 py-2 text-[0.9375rem] font-medium text-ink/75 transition-colors duration-200 hover:bg-ink/[0.05] hover:text-ink aria-[current=page]:bg-ink/[0.06] aria-[current=page]:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/membership" onClick={close} className="btn btn-red btn-sm hidden sm:inline-flex">
            Join the club <Arrow className="size-3.5" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-ink/[0.05] lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-[420ms] ease-[var(--ease-out)] ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-[420ms] ease-[var(--ease-out)] ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile and tablet menu */}
      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-state={open ? "open" : "closed"}
        inert={!open}
        className="menu-panel fixed inset-x-0 top-[var(--header-h)] bottom-0 z-[60] overflow-y-auto bg-paper lg:hidden"
      >
        <div className="frame flex min-h-full flex-col pt-4 pb-8">
          <nav aria-label="Site">
            <ul>
              {menu.map((item, i) => (
                <li key={item.href} className="menu-item border-b border-line" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-center justify-between py-4 text-[1.6rem] leading-tight font-semibold tracking-[-0.025em] aria-[current=page]:text-red-deep sm:text-[2rem]"
                  >
                    {item.label}
                    <Arrow className="size-4 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-item mt-auto pt-10" style={{ "--i": menu.length } as CSSProperties}>
            {isPublishable(training.venue) ? (
              <p className="text-small text-muted">
                Training: {training.day.value}s, {training.time.value}, {training.venue.value}
              </p>
            ) : null}
            <p className="mt-1 text-small">
              <a href={`mailto:${contact.email.value}`} className="link">{contact.email.value}</a>
            </p>
            <Link href="/membership" onClick={close} className="btn btn-red mt-6 w-full">
              Join the club <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
