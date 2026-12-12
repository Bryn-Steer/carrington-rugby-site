import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { photos, type PhotoKey } from "@/content/photos";

type Variant = "scarlet" | "gold" | "navy" | "outline-light" | "outline-dark";

const variants: Record<Variant, string> = {
  scarlet: "bg-scarlet text-white hover:bg-scarlet-deep",
  gold: "bg-gold text-navy hover:bg-white",
  navy: "bg-navy text-white hover:bg-navy-3",
  "outline-light": "text-white shadow-[inset_0_0_0_2px_currentColor] hover:bg-white hover:text-navy",
  "outline-dark": "text-navy shadow-[inset_0_0_0_2px_currentColor] hover:bg-navy hover:text-white",
};

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 font-display text-xl font-extrabold leading-none tracking-wide transition-colors duration-150 [font-variation-settings:'opsz'_40]";

/** Square-cornered button-styled link. Rugby kit doesn't do pills. */
export function ButtonLink({ variant = "scarlet", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${buttonBase} ${variants[variant]} ${className}`} {...props} />;
}

export function Button({ variant = "scarlet", className = "", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${buttonBase} ${variants[variant]} cursor-pointer disabled:cursor-wait disabled:opacity-70 ${className}`} {...props} />;
}

/** Club photo from the registry, with consistent alt text and focal point. */
export function Photo({ name, sizes, priority = false, className = "", fill = true, quality = 75 }: {
  name: PhotoKey;
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
  quality?: 70 | 75 | 80;
}) {
  const p = photos[name];
  if (fill) {
    return (
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={`object-cover ${className}`}
        style={{ objectPosition: p.focus }}
      />
    );
  }
  return <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={sizes} priority={priority} quality={quality} className={className} />;
}

/** Section heading block: one display heading and an optional standfirst. */
export function SectionHead({ title, children, id, tone = "light", className = "" }: {
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className="text-title uppercase">{title}</h2>
      {children ? <div className={`mt-5 text-lede ${tone === "dark" ? "text-mist" : "text-slate"}`}>{children}</div> : null}
    </div>
  );
}

/** Arrow glyph used sparingly beside "more" links. Decorative only. */
export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 2l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}
