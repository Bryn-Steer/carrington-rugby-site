import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { channels, contact, emailHref, socials } from "@/content/club";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|json)$/.test(f) ? [p] : [];
  });
}

describe("contact channels", () => {
  it("uses the club's confirmed email address", () => {
    expect(contact.email).toMatchObject({ value: "carringtonrufc@gmail.com", status: "verified" });
    expect("note" in contact.email).toBe(false);
    expect(channels.email.href).toBe("mailto:carringtonrufc@gmail.com");
    expect(emailHref("Training venue")).toBe("mailto:carringtonrufc@gmail.com?subject=Training%20venue");
  });

  it("links Instagram messages and the profile to the verified account", () => {
    expect(channels.instagram.href).toBe("https://ig.me/m/carrington_rufc");
    expect(channels.instagram.profile).toBe("https://www.instagram.com/carrington_rufc/");
    expect(socials.find((s) => s.label === "Instagram")).toMatchObject({ href: channels.instagram.profile, handle: "@carrington_rufc", status: "verified" });
  });

  it("has no other club email address anywhere in the site's code or content", () => {
    // The only other address allowed is the RFU Safeguarding Team's, published by the RFU.
    const found = new Set<string>();
    for (const f of ["app", "components", "content", "lib"].flatMap(files)) {
      for (const m of readFileSync(f, "utf8").matchAll(/[\w.+-]+@[\w-]+\.[\w.]+/g)) if (!/@example\.com/i.test(m[0])) found.add(m[0].toLowerCase());
    }
    expect([...found].sort()).toEqual(["carringtonrufc@gmail.com", "safeguarding@rfu.com"]);
  });
});
