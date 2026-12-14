import { describe, expect, it } from "vitest";
import { emptyEnquiry, enquiryBody, isSpam, mailtoHref, prefillFromQuery, validateEnquiry, type Enquiry } from "@/lib/enquiry";

const valid: Enquiry = { ...emptyEnquiry, name: "Sam Taylor", email: "sam@example.com", interest: "playing", experience: "never" };

describe("validateEnquiry", () => {
  it("accepts a complete playing enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it("requires name, email and interest (no consent box: replies rely on legitimate interests)", () => {
    const errors = validateEnquiry(emptyEnquiry);
    expect(Object.keys(errors).sort()).toEqual(["email", "interest", "name"]);
  });

  it("rejects malformed email addresses", () => {
    expect(validateEnquiry({ ...valid, email: "sam@example" }).email).toMatch(/format/);
    expect(validateEnquiry({ ...valid, email: "sam example.com" }).email).toBeDefined();
  });

  it("accepts UK phone formats and rejects others", () => {
    expect(validateEnquiry({ ...valid, phone: "07700 900123" }).phone).toBeUndefined();
    expect(validateEnquiry({ ...valid, phone: "+44 7700 900123" }).phone).toBeUndefined();
    expect(validateEnquiry({ ...valid, phone: "(0161) 496 0000" }).phone).toBeUndefined();
    expect(validateEnquiry({ ...valid, phone: "12345" }).phone).toBeDefined();
  });

  it("asks players for their experience", () => {
    expect(validateEnquiry({ ...valid, experience: "" }).experience).toBeDefined();
    expect(validateEnquiry({ ...valid, interest: "volunteering", experience: "" }).experience).toBeUndefined();
  });

  it("requires a message for sponsorship and other enquiries", () => {
    expect(validateEnquiry({ ...valid, interest: "sponsorship", message: "" }).message).toBeDefined();
    expect(validateEnquiry({ ...valid, interest: "sponsorship", message: "We run a local café." }).message).toBeUndefined();
  });

  it("limits message length", () => {
    expect(validateEnquiry({ ...valid, message: "x".repeat(2001) }).message).toBeDefined();
  });
});

describe("enquiry output", () => {
  it("flags honeypot submissions as spam", () => {
    expect(isSpam({ ...valid, company: "Bot Ltd" })).toBe(true);
    expect(isSpam(valid)).toBe(false);
  });

  it("builds a readable email body and an encoded mailto link", () => {
    const body = enquiryBody({ ...valid, message: "See you Wednesday & thanks!" });
    expect(body).toContain("Experience: I’ve never played");
    const href = mailtoHref("club@example.com", valid);
    expect(href.startsWith("mailto:club@example.com?subject=")).toBe(true);
    expect(href).not.toContain(" ");
  });
});

describe("prefillFromQuery", () => {
  it("accepts known values from Find your place links", () => {
    expect(prefillFromQuery("playing", "returning")).toEqual({ interest: "playing", experience: "returning" });
  });

  it("ignores unknown or injected values", () => {
    expect(prefillFromQuery("<script>", "pro")).toEqual({ interest: "", experience: "" });
    expect(prefillFromQuery(null, null, "volunteering")).toEqual({ interest: "volunteering", experience: "" });
  });
});
