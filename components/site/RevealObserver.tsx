"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements as they scroll into view by setting
 * data-in. It starts after hydration (so it never changes server-rendered
 * markup React is still checking) and keeps watching for new elements after
 * client navigation. Photo reveals are clipped to nothing until revealed,
 * and a fully clipped element never intersects, so those are observed
 * through their parent.
 *
 * Only runs when <html> has the "motion" class (see app/layout.tsx).
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __reveal?: boolean }).__reveal = true;
    if (!root.classList.contains("motion")) return;

    const targets = new WeakMap<Element, Element[]>();
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          targets.get(e.target)?.forEach((el) => el.setAttribute("data-in", ""));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const watch = el.getAttribute("data-reveal") === "photo" && el.parentElement ? el.parentElement : el;
        const list = targets.get(watch);
        if (list) list.push(el);
        else {
          targets.set(watch, [el]);
          io.observe(watch);
        }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
