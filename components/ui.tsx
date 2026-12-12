import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { photos, type PhotoKey } from "@/content/photos";

/* ------------------------------------------------------------------------ */
/* Arrow: travels out and returns on hover (.arrow-swap in globals.css)      */
/* ------------------------------------------------------------------------ */
function ArrowGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M0 7h18M12 1l6 6-6 6" />
    </svg>
  );
}

export function Arrow({ className = "w-5" }: { className?: string }) {
  return (
    <span className="arrow-swap" aria-hidden="true">
      <ArrowGlyph className={className} />
      <ArrowGlyph className={className} />
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/* Buttons                                                                    */
/* ------------------------------------------------------------------------ */
type Variant = "red" | "red-on-dark" | "light" | "dark" | "gold";

const variants: Record<Variant, string> = {
  red: "bg-red text-bone [--fill:var(--color-midnight)]",
  "red-on-dark": "bg-red text-bone [--fill:var(--color-bone)] hover:text-midnight focus-visible:text-midnight",
  light: "bg-bone text-midnight [--fill:var(--color-red)] hover:text-bone focus-visible:text-bone",
  dark: "bg-midnight text-bone [--fill:var(--color-red)]",
  gold: "bg-gold text-midnight [--fill:var(--color-bone)]",

};

const base =
  "btn-fill group inline-flex min-h-14 items-center justify-between gap-6 pl-6 pr-5 font-sans text-[1.02rem] font-semibold tracking-[-0.01em] transition-colors duration-300";

/** The primary action. One per view. */
export function ButtonLink({ variant = "red", className = "", children, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function Button({ variant = "red", className = "", children, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} cursor-pointer disabled:cursor-wait disabled:opacity-70 ${className}`} {...props}>
      <span>{children}</span>
      <Arrow />
    </button>
  );
}

/** Secondary action: text with a drawn underline and the travelling arrow. */
export function TextLink({ href, children, className = "", external = false }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const inner = (
    <>
      <span className="link">{children}</span>
      <Arrow className="w-4" />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  const cls = `group inline-flex items-center gap-3 font-semibold ${className}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

/* ------------------------------------------------------------------------ */
/* Photography                                                                */
/* ------------------------------------------------------------------------ */
export function Photo({ name, sizes, priority = false, className = "", quality = 75, focus }: {
  name: PhotoKey;
  sizes: string;
  priority?: boolean;
  className?: string;
  quality?: 70 | 75 | 80;
  /** Override the registry's focal point for a specific crop. */
  focus?: string;
}) {
  const p = photos[name];
  return (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={`object-cover ${className}`}
      style={{ objectPosition: focus ?? p.focus }}
    />
  );
}

/**
 * A photograph in a frame, revealed by the crest-slant wipe as it scrolls in.
 * `box` sizes the photograph (e.g. "aspect-[4/5]"); `className` places the
 * whole frame in the layout. `slant` cuts one corner at the crest's 17 degrees.
 */
export function Frame({ name, sizes, box = "aspect-[4/3]", className = "", slant, slantScale, priority, reveal = true, delay, focus, caption, captionTone = "light" }: {
  name: PhotoKey;
  sizes: string;
  box?: string;
  className?: string;
  slant?: "bl" | "tr" | "br";
  slantScale?: number;
  priority?: boolean;
  reveal?: boolean;
  delay?: number;
  focus?: string;
  caption?: ReactNode;
  captionTone?: "light" | "dark";
}) {
  const Tag = caption ? "figure" : "div";
  const style = { ...(delay ? { "--d": `${delay}ms` } : {}), ...(slantScale ? { "--slant-scale": slantScale } : {}) } as CSSProperties;
  return (
    <Tag className={`${slant ? "slant-host" : ""} ${className}`}>
      <div className={`relative overflow-hidden bg-navy ${box} ${slant ? `slant-${slant}` : ""}`} style={style}>
        <div className="absolute inset-0" data-reveal={reveal ? "photo" : undefined} style={style}>
          <Photo name={name} sizes={sizes} priority={priority} focus={focus} />
        </div>
      </div>
      {caption ? (
        <figcaption className={`label mt-3 flex gap-3 ${captionTone === "dark" ? "text-fog" : "text-stone"}`}>
          <span aria-hidden="true" className="split-mark mt-[0.1em] shrink-0" />
          <span>{caption}</span>
        </figcaption>
      ) : null}
    </Tag>
  );
}

/* ------------------------------------------------------------------------ */
/* Type helpers                                                               */
/* ------------------------------------------------------------------------ */

/** Headline lines that rise out of a mask. Put inside a heading with data-reveal. */
export function Lines({ lines, start = 0 }: { lines: ReactNode[]; start?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span data-line="" key={i}>
          <span style={{ "--i": i + start } as CSSProperties}>{line}</span>
        </span>
      ))}
    </>
  );
}

/** Folio: a numbered editorial marker, e.g. "02 / Matchday". */
export function Folio({ n, children, tone = "light", className = "" }: { n?: string; children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${tone === "dark" ? "text-fog" : "text-stone"} ${className}`}>
      {n ? <span className={tone === "dark" ? "text-gold" : "text-red-deep"}>{n}</span> : <span aria-hidden="true" className="split-mark" />}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}
