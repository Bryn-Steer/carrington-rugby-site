import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { photos, type PhotoKey } from "@/content/photos";

/* ------------------------------------------------------------------------ */
/* Arrow                                                                      */
/* ------------------------------------------------------------------------ */
export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`arrow shrink-0 ${className}`} aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* Buttons                                                                    */
/* ------------------------------------------------------------------------ */
export type ButtonVariant = "red" | "gold" | "ink" | "white" | "outline" | "glass";

function btnClass(variant: ButtonVariant, size: "md" | "sm", className: string) {
  return `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;
}

export function ButtonLink({ variant = "red", size = "md", arrow = true, className = "", children, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: "md" | "sm"; arrow?: boolean }) {
  return (
    <Link className={btnClass(variant, size, className)} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function Button({ variant = "red", size = "md", className = "", children, ...props }: ComponentProps<"button"> & { variant?: ButtonVariant; size?: "md" | "sm" }) {
  return (
    <button className={`${btnClass(variant, size, className)} disabled:cursor-wait disabled:opacity-70`} {...props}>
      {children}
      <Arrow />
    </button>
  );
}

/** Secondary action: text with a drawn underline and an arrow. */
export function TextLink({ href, children, className = "", external = false }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const inner = (
    <>
      <span className="link">{children}</span>
      <Arrow className="size-3.5" />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  const cls = `group inline-flex items-center gap-2 font-semibold ${className}`;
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
 * A rounded photograph that opens as it scrolls into view.
 * `ratio` sets its shape (e.g. "aspect-[4/5]"); `className` places it.
 */
export function Picture({ name, sizes, ratio = "aspect-[4/3]", className = "", priority, reveal = true, delay, focus, caption, zoom = false }: {
  name: PhotoKey;
  sizes: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
  reveal?: boolean;
  delay?: number;
  focus?: string;
  caption?: ReactNode;
  zoom?: boolean;
}) {
  const style = delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined;
  const img = (
    <div className={`photo ${ratio} ${zoom ? "zoom" : ""}`} data-reveal={reveal ? "photo" : undefined} style={style}>
      <Photo name={name} sizes={sizes} priority={priority} focus={focus} />
    </div>
  );
  if (!caption) return <div className={className}>{img}</div>;
  return (
    <figure className={className}>
      {img}
      <figcaption className="mt-3 text-small text-muted">{caption}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------------ */
/* Type helpers                                                               */
/* ------------------------------------------------------------------------ */

/** Headline lines that rise out of a mask on load (openings only). */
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

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/**
 * The standard section opening: eyebrow, heading, optional intro and action.
 * "split" puts the intro beside the heading on wide screens; "row" puts the
 * action at the far right.
 */
export function SectionHead({ id, eyebrow, title, intro, action, layout = "stack", className = "" }: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  layout?: "stack" | "split" | "row";
  className?: string;
}) {
  if (layout === "split") {
    return (
      <div className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8 ${className}`}>
        <div className="lg:col-span-7" data-reveal="">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 id={id} className="mt-5 max-w-[18ch] text-h2">{title}</h2>
        </div>
        {intro || action ? (
          <div className="lg:col-span-4 lg:col-start-9" data-reveal="" style={{ "--i": 1 } as CSSProperties}>
            {intro ? <div className="text-muted">{intro}</div> : null}
            {action ? <div className="mt-6">{action}</div> : null}
          </div>
        ) : null}
      </div>
    );
  }
  if (layout === "row") {
    return (
      <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-6 ${className}`} data-reveal="">
        <div>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 id={id} className="mt-5 max-w-[20ch] text-h2">{title}</h2>
          {intro ? <div className="mt-5 max-w-xl text-muted">{intro}</div> : null}
        </div>
        {action}
      </div>
    );
  }
  return (
    <div className={`max-w-2xl ${className}`} data-reveal="">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="mt-5 text-h2">{title}</h2>
      {intro ? <div className="mt-5 text-lead text-muted">{intro}</div> : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
