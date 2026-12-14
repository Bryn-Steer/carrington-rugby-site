import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { contact, siteUrl } from "@/content/club";
import { policyLinks, routes } from "@/content/routes";
import nextConfig from "@/next.config";

const read = (p: string) => readFileSync(p, "utf8");
const MOTION_KEY = read("components/site/MotionToggle.tsx").match(/MOTION_KEY = "([^"]+)"/)![1];
/** git grep output, or "" when nothing matches (git exits 1). */
const gitGrep = (...args: string[]) => {
  try { return execFileSync("git", ["grep", ...args], { encoding: "utf8" }).trim(); } catch { return ""; }
};

/** Static page routes under app/, e.g. "/", "/about", "/news". */
function appRoutes(dir = "app", prefix = ""): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name.startsWith("[") || name.startsWith("_") || name.startsWith("(")) continue;
      out.push(...appRoutes(full, `${prefix}/${name}`));
    } else if (name === "page.tsx") out.push(prefix || "/");
  }
  return out;
}

describe("route registry", () => {
  it("lists every page in app/, and every listed page exists", () => {
    const pages = appRoutes().sort();
    expect(routes.map((r) => r.path).sort()).toEqual(pages);
  });

  it("guards draft pages so production returns 404", () => {
    for (const r of routes.filter((x) => x.status === "draft")) {
      const src = read(`app${r.path}/page.tsx`);
      expect(src, r.path).toContain(`routeIsLive("${r.path}")`);
      expect(src, r.path).toContain("notFound()");
      expect(src, r.path).toContain(`draftRobots("${r.path}")`);
    }
  });

  it("puts the required policy pages in the footer", () => {
    const paths = policyLinks.map((l) => l.path);
    for (const p of ["/privacy", "/cookies", "/accessibility", "/safeguarding", "/sitemap"]) expect(paths).toContain(p);
    expect(read("components/site/SiteFooter.tsx")).toContain("policyLinks.map");
    expect(read("components/site/SiteFooter.tsx")).toContain("Designed &amp; developed by");
  });
});

describe("XML sitemap", () => {
  const entries = sitemap();
  it("uses absolute, canonical HTTPS URLs without trailing slashes, once each", () => {
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const u of urls) {
      expect(u.startsWith(`${siteUrl}`)).toBe(true);
      expect(u.startsWith("https://www.")).toBe(true);
      if (u !== siteUrl) expect(u.endsWith("/")).toBe(false);
    }
  });
  it("gives every entry a valid last-modified date", () => {
    for (const e of entries) expect(Number.isNaN(Date.parse(String(e.lastModified))), e.url).toBe(false);
  });
});

describe("security headers", async () => {
  const rules = await nextConfig.headers!();
  const headers = Object.fromEntries(rules[0].headers.map((h) => [h.key.toLowerCase(), h.value]));
  it("sends the expected headers on every path", () => {
    expect(rules[0].source).toBe("/(.*)");
    for (const h of ["content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options", "cross-origin-opener-policy"]) expect(headers[h], h).toBeTruthy();
    expect(headers["x-frame-options"]).toBe("DENY");
  });
  it("keeps the Content Security Policy tight", () => {
    const csp = headers["content-security-policy"];
    for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "frame-src 'none'"]) expect(csp).toContain(d);
    expect(csp).not.toMatch(/\*/);
    expect(csp).not.toContain("unsafe-eval");
  });
  it("asks search engines to index only the canonical host", () => {
    expect(rules[1]).toMatchObject({ missing: [{ type: "host", value: "www.carringtonrugby.com" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
  });
  it("leaves HSTS to Vercel's default (no includeSubDomains or preload)", () => {
    expect(headers["strict-transport-security"]).toBeUndefined();
  });
});

describe("policy content matches how the site works", () => {
  it("privacy notice names the confirmed contact, the ICO and the complaints duty", () => {
    const src = read("app/privacy/page.tsx");
    expect(src).toContain("contact.email.value");
    expect(contact.email.status).toBe("verified");
    expect(src).toContain("ico.org.uk/make-a-complaint");
    expect(src).toContain("within 30 days");
    expect(src).toMatch(/don’t send anything to this website/);
  });
  it("cookie notice lists the only storage key the site uses", () => {
    expect(read("app/cookies/page.tsx")).toContain(MOTION_KEY);
    const storageUsers = gitGrep("-l", "--untracked", "-E", "localStorage|sessionStorage|document\\.cookie|indexedDB", "--", "app", "components", "lib", "content").split("\n").sort();
    expect(storageUsers).toEqual(["app/layout.tsx", "components/site/MotionToggle.tsx"]);
  });
  it("loads no third-party scripts, analytics or embeds", () => {
    const src = gitGrep("-n", "-i", "--untracked", "-E", "googletagmanager|google-analytics|gtag\\(|fbq\\(|@vercel/analytics|@vercel/speed-insights|<iframe|instagram\\.com/embed|hotjar|clarity\\.ms", "--", "app", "components", "lib");
    expect(src).toBe("");
  });
  it("safeguarding page doesn't route concerns through Instagram", () => {
    const src = read("app/safeguarding/page.tsx");
    expect(src).not.toContain("channels.instagram");
    expect(src).toContain("safeguarding@rfu.com");
    expect(src).toContain("999");
  });
});

describe("motion and accessibility safeguards", () => {
  const css = read("app/globals.css");
  it("turns animation off for reduced motion and lets visitors pause it", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration: 0\.01ms !important/);
    expect(css).toContain(".paused .marquee-track, .paused .spin-slow { animation-play-state: paused !important; }");
    expect(read("app/layout.tsx")).toContain("prefers-reduced-motion: reduce");
    expect(read("components/brand.tsx")).toContain("<MotionToggle");
  });
  it("hides repeated decorative text and counting numbers from screen readers", () => {
    expect(read("components/brand.tsx")).toMatch(/aria-hidden="true" className="marquee/);
    expect(read("app/page.tsx")).toMatch(/sr-only">Score: Carrington/);
  });
  it("keeps a skip link and a focusable main landmark", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain('href="#main"');
    expect(layout).toContain('<main id="main" tabIndex={-1}');
  });
});

describe("repository hygiene", () => {
  it("contains no credentials or personal phone numbers", () => {
    expect(() => execFileSync("node", ["scripts/secret-scan.mjs"], { encoding: "utf8" })).not.toThrow();
  });
  it("keeps camera originals and env files out of git", () => {
    const ignore = read(".gitignore");
    expect(ignore).toContain("assets-src/originals/");
    expect(ignore).toMatch(/^\.env\*$/m);
    expect(existsSync(".env")).toBe(false);
  });
});
