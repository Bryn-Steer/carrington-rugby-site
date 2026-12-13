"use client";

import { useEffect } from "react";

/**
 * Small interaction layer, active only with html.motion:
 *  - Magnetic buttons: `.btn` and `[data-magnetic]` lean a few pixels towards
 *    a fine pointer and settle back on leave.
 *  - Count-ups: `[data-count]` numbers run up from zero when first seen. The
 *    final value is server-rendered, so without JS the number is simply there.
 */
export function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;

    /* Magnetic buttons (fine pointers only) */
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let active: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".btn, [data-magnetic]");
      if (active && active !== el) {
        active.style.setProperty("--mx", "0px");
        active.style.setProperty("--my", "0px");
        active = null;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.setProperty("--mx", `${(x * 6).toFixed(2)}px`);
      el.style.setProperty("--my", `${(y * 4).toFixed(2)}px`);
      active = el;
    };
    const onLeave = () => {
      if (active) {
        active.style.setProperty("--mx", "0px");
        active.style.setProperty("--my", "0px");
        active = null;
      }
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    /* Count-ups */
    const counted = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || counted.has(e.target)) continue;
          counted.add(e.target);
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.count);
          if (!Number.isFinite(to) || to <= 0) continue;
          const start = performance.now();
          const dur = 1400;
          el.textContent = "0";
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = String(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    const scan = () => document.querySelectorAll("[data-count]").forEach((el) => { if (!counted.has(el)) io.observe(el); });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
