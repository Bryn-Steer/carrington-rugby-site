import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { MotionToggle } from "./site/MotionToggle";

/**
 * Brand elements built around the official crest. The crest itself is only
 * ever shown as supplied (full colour or the mono version, faded); nothing
 * here redraws it.
 */

/**
 * A continuous typographic ribbon. Decorative, so hidden from assistive tech;
 * the pause button beside it stops all continuous motion (WCAG 2.2.2).
 */
export function Marquee({ words, tone = "gold", speed = 42, className = "" }: {
  words: string[];
  tone?: "gold" | "red" | "night";
  speed?: number;
  className?: string;
}) {
  const tones = {
    gold: "bg-gold text-ink",
    red: "bg-red text-white",
    night: "bg-night text-gold",
  } as const;
  const dot = tone === "gold" ? "bg-red" : tone === "red" ? "bg-gold" : "bg-red";
  const run = (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] leading-none font-extrabold tracking-[0.01em] uppercase [font-stretch:64%] sm:px-9">{w}</span>
          <span className={`size-2.5 rotate-45 ${dot}`} />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`relative ${tones[tone]} ${className}`}>
      <div aria-hidden="true" className="marquee overflow-hidden py-4 select-none sm:py-5" style={{ "--marquee-speed": `${speed}s` } as CSSProperties}>
        <div className="marquee-track">
          {run}
          {run}
          {run}
          {run}
        </div>
      </div>
      <MotionToggle variant="icon" className="absolute top-1/2 right-[var(--inset)] -translate-y-1/2" />
    </div>
  );
}

/** The crest inside a slowly turning ring of type: "Carrington RUFC · The Pigs · Est. 1957". */
export function CrestBadge({ size = 168, className = "", label = "Carrington RUFC • The Pigs • Est. 1957 • " }: { size?: number; className?: string; label?: string }) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id="crest-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <circle cx="100" cy="100" r="99" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <text fill="currentColor" style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" }}>
          <textPath href="#crest-ring" textLength="510">{label}</textPath>
        </text>
      </svg>
      <Image src="/brand/crest.png" alt="" width={92} height={103} className="absolute top-1/2 left-1/2 h-[52%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_24px_rgb(0_0_0/0.45)]" />
    </div>
  );
}

/** The mono crest, faded into a section as atmosphere. */
export function CrestWatermark({ className = "", size = "min(70vw, 760px)", opacity = 0.08 }: { className?: string; size?: string; opacity?: number }) {
  return (
    <Image
      src="/brand/crest-mono.png"
      alt=""
      aria-hidden="true"
      width={640}
      height={720}
      sizes="760px"
      className={`crest-mark h-auto ${className}`}
      style={{ width: size, opacity }}
    />
  );
}

/** A section number in the campaign style, e.g. "02 — Matchday". */
export function Chapter({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.75rem] font-bold tracking-[0.16em] uppercase ${className}`}>
      <span className="chapter-n tabular">{n}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}
