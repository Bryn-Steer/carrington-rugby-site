"use client";

import { useEffect, useState } from "react";

/**
 * Pause or play the site's continuous animation: the marquee and the turning
 * crest ring (WCAG 2.2.2 Pause, Stop, Hide). The choice is remembered on this
 * device in localStorage under "carrington:motion", only after the visitor
 * presses the button (see /cookies). Hidden when motion is already off
 * (reduced motion requested, or no JavaScript).
 */
export const MOTION_KEY = "carrington:motion";
const EVENT = "carrington:motion";

export function MotionToggle({ variant = "text", className = "" }: { variant?: "text" | "icon"; className?: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const sync = () => setPaused(document.documentElement.classList.contains("paused"));
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const toggle = () => {
    const next = !paused;
    document.documentElement.classList.toggle("paused", next);
    try {
      if (next) localStorage.setItem(MOTION_KEY, "paused");
      else localStorage.removeItem(MOTION_KEY);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };

  const label = paused ? "Play animation" : "Pause animation";
  if (variant === "icon") {
    return (
      <button type="button" onClick={toggle} aria-pressed={paused} className={`motion-toggle grid size-9 cursor-pointer place-items-center rounded-full bg-ink text-gold transition-colors hover:bg-red hover:text-white ${className}`}>
        <span className="sr-only">Pause animation</span>
        {paused ? (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor" /></svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>
        )}
      </button>
    );
  }
  return (
    <button type="button" onClick={toggle} className={`motion-toggle cursor-pointer transition-colors hover:text-white ${className}`}>
      {label}
    </button>
  );
}
