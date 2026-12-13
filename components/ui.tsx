import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { photos, type Photo as PhotoData, type PhotoKey } from "@/content/photos";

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
const BREAKPOINTS: Record<string, number> = { sm: 640, md: 768, lg: 1024, xl: 1280 };

/** Aspect ratios from classes like "aspect-[4/3] lg:aspect-[16/9]", keyed by min-width. */
function boxRatios(classes: string): [number, number][] {
  const out: [number, number][] = [];
  for (const m of classes.matchAll(/(?:(sm|md|lg|xl):)?aspect-\[(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\]/g)) {
    out.push([m[1] ? BREAKPOINTS[m[1]] : 0, Number(m[2]) / Number(m[3])]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}

/**
 * `object-fit: cover` crops a photo whose shape differs from its box, so the
 * browser needs more pixels than the box width. Scale each `sizes` entry by
 * how much wider the photo's cropped width is than the box.
 */
export function coverSizes(sizes: string, photoRatio: number, box: string, scale = 1): string {
  const ratios = boxRatios(box);
  if (!ratios.length && scale === 1) return sizes;
  const factor = (minWidth: number, below?: number) => {
    const applicable = ratios.filter(([bp]) => (below === undefined ? bp <= minWidth : bp < below));
    const pool = applicable.length ? (below === undefined ? [applicable[applicable.length - 1]] : applicable) : ratios.slice(0, 1);
    const f = Math.max(1, ...pool.map(([, r]) => photoRatio / r));
    return +(f * scale).toFixed(3);
  };
  const entries = sizes.split(",").map((e) => e.trim());
  const mins = entries.map((e) => Number(e.match(/\(min-width:\s*(\d+)px\)/)?.[1] ?? NaN));
  const smallest = Math.min(...mins.filter((n) => !Number.isNaN(n)));
  return entries
    .map((e, i) => {
      const length = e.replace(/^\([^)]*\)\s*/, "");
      const cond = e.slice(0, e.length - length.length);
      const f = Number.isNaN(mins[i]) ? factor(0, Number.isFinite(smallest) ? smallest : Infinity) : factor(mins[i]);
      return f === 1 ? e : `${cond}calc(${length} * ${f})`;
    })
    .join(", ");
}

/** Full-bleed sizes: the box is the viewport width by `height` tall. */
function bleedSizes(ratio: number, height: string) {
  return `max(100vw, calc(${height} * ${+ratio.toFixed(3)}))`;
}

export function Photo({ name, sizes = "100vw", priority = false, className = "", quality = 75, focus, box = "", scale = 1, bleed }: {
  name: PhotoKey;
  /** Width of the box, as for `<img sizes>`. Adjusted for cover cropping. */
  sizes?: string;
  /** Above the fold: load eagerly at high priority. */
  priority?: boolean;
  className?: string;
  quality?: 70 | 75 | 80;
  focus?: string;
  /** The box's aspect classes, e.g. "aspect-[4/3] lg:aspect-[16/9]". */
  box?: string;
  /** Extra zoom applied in CSS (parallax), so enough pixels are fetched. */
  scale?: number;
  /** Full-bleed stage height (CSS), e.g. "min(88svh, 860px)": art-directs portrait screens. */
  bleed?: string;
}) {
  const p: PhotoData = photos[name];
  const ratio = p.width / p.height;
  const load = priority ? ({ loading: "eager", fetchPriority: "high" } as const) : {};
  const position = focus ?? p.focus;

  if (bleed) {
    const { props } = getImageProps({ src: p.src, alt: p.alt, fill: true, quality, sizes: bleedSizes(ratio, bleed), ...load });
    const portrait = p.portrait;
    const tall = portrait
      ? getImageProps({ src: portrait.src, alt: p.alt, fill: true, quality, sizes: bleedSizes(portrait.width / portrait.height, bleed) }).props
      : null;
    const style = { ...props.style, "--fp": position, "--fp-tall": portrait?.focus ?? position } as CSSProperties;
    return (
      <picture>
        {tall ? <source media="(max-aspect-ratio: 1/1)" srcSet={tall.srcSet} sizes={tall.sizes} /> : null}
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...props} className={`art-photo object-cover ${className}`} style={style} />
      </picture>
    );
  }

  // A box that is portrait at every breakpoint gets the portrait crop outright.
  const ratios = boxRatios(box);
  const usePortrait = Boolean(p.portrait) && ratios.length > 0 && ratios.every(([, r]) => r <= 1);
  const v = usePortrait && p.portrait ? p.portrait : p;
  return (
    <Image
      src={v.src}
      alt={p.alt}
      fill
      sizes={coverSizes(sizes, v.width / v.height, box, scale)}
      preload={priority}
      {...load}
      quality={quality}
      className={`object-cover ${className}`}
      style={{ objectPosition: usePortrait ? (focus ?? v.focus) : position }}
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
      <Photo name={name} sizes={sizes} priority={priority} focus={focus} box={ratio} scale={/(^|\s)parallax(\s|$)/.test(className) ? 1.16 : /(^|\s)parallax-soft(\s|$)/.test(className) || zoom ? 1.06 : 1} />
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
