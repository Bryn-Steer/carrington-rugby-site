"use client";

import { channels } from "@/content/club";
import { useId, useRef, useState, type FormEvent } from "react";
import {
  emptyEnquiry,
  enquiryBody,
  enquirySubject,
  experienceLevels,
  interests,
  isSpam,
  mailtoHref,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
  type Experience,
  type Interest,
} from "@/lib/enquiry";
import { Button } from "./ui";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent-endpoint" | "sent-mailto" | "failed";

const fieldBase =
  "mt-2 block w-full rounded-[12px] border border-ink/15 bg-white px-4 py-3 text-base text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted hover:border-ink/30 focus:border-ink focus:shadow-[0_0_0_3px_rgb(200_20_15/0.14)] focus:outline-none aria-[invalid=true]:border-red";

const messageHints: Partial<Record<string, string>> = {
  playing: "Anything we should know: questions, injuries, when you’d like to start.",
  volunteering: "What you’d like to help with, and roughly when you’re free.",
  sponsorship: "Your business, what you’d like to achieve, and any budget or timing in mind.",
  supporting: "Anything you’d like to know about matchdays or socials.",
  other: "What you’d like to ask or tell the club.",
};

export function EnquiryForm({ to, defaultInterest = "", defaultExperience = "", heading = "Send us a message" }: { to: string; defaultInterest?: Interest | ""; defaultExperience?: Experience | ""; heading?: string }) {
  const id = useId();
  const [values, setValues] = useState<Enquiry>({ ...emptyEnquiry, interest: defaultInterest, experience: defaultExperience });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const fid = (name: keyof Enquiry) => `${id}-${name}`;
  const describedBy = (name: keyof Enquiry, hint?: boolean) =>
    [hint ? `${fid(name)}-hint` : null, errors[name] ? `${fid(name)}-error` : null].filter(Boolean).join(" ") || undefined;

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (isSpam(values)) {
      setStatus("sent-endpoint");
      return;
    }
    setStatus("sending");
    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ subject: enquirySubject(values), message: enquiryBody(values), email: values.email, name: values.name }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent-endpoint");
      } catch {
        setStatus("failed");
      }
    } else {
      window.location.href = mailtoHref(to, values);
      setStatus("sent-mailto");
    }
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [keyof Enquiry, string][];

  if (status === "sent-endpoint" || status === "sent-mailto") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[var(--radius-lg)] bg-white p-8 outline-none sm:p-10">
        <p className="text-small font-semibold text-red-deep">Thank you</p>
        <h3 className="mt-3 text-h3">{status === "sent-endpoint" ? "Message sent." : "Your message is ready to send."}</h3>
        {status === "sent-endpoint" ? (
          <p className="mt-3 text-muted">Thanks, {values.name.split(" ")[0] || "there"}. Someone from the club will reply to {values.email}.</p>
        ) : (
          <p className="mt-3 text-muted">
            Your email app should have opened with your message filled in. Press send there to reach the club. If nothing opened, email{" "}
            <a className="link font-semibold" href={mailtoHref(to, values)}>{to}</a> directly, or{" "}
            <a className="link font-semibold" href={channels.instagram.href} target="_blank" rel="noopener noreferrer">message us on Instagram<span className="sr-only"> (opens in a new tab)</span></a>.
          </p>
        )}
        <button type="button" className="link mt-6 cursor-pointer font-semibold" onClick={() => { setValues({ ...emptyEnquiry, interest: defaultInterest, experience: defaultExperience }); setStatus("idle"); }}>
          Start a new message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="text-h3">{heading}</h3>
      <p className="mt-1 text-small text-muted">Fields marked optional can be left blank.</p>

      {errorList.length ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-[12px] bg-red/[0.06] p-5 outline-none">
          <h4 className="font-semibold">Check {errorList.length === 1 ? "this answer" : `these ${errorList.length} answers`}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([key, msg]) => (
              <li key={key}><a className="link text-red-deep" href={`#${fid(key)}`}>{msg}</a></li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === "failed" ? (
        <p role="alert" className="mt-6 rounded-[12px] bg-red/[0.06] p-5">
          The message didn’t send. Check your connection and try again, email <a className="link font-semibold" href={`mailto:${to}`}>{to}</a>, or <a className="link font-semibold" href={channels.instagram.href} target="_blank" rel="noopener noreferrer">message us on Instagram<span className="sr-only"> (opens in a new tab)</span></a>.
        </p>
      ) : null}

      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field id={fid("name")} label="Your name" error={errors.name}>
          <input id={fid("name")} name="name" type="text" autoComplete="name" className={fieldBase} value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} required />
        </Field>
        <Field id={fid("email")} label="Email address" error={errors.email}>
          <input id={fid("email")} name="email" type="email" inputMode="email" autoComplete="email" className={fieldBase} value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} required />
        </Field>
        <Field id={fid("phone")} label="Phone number (optional)" hint="Only if you’d like a call back." error={errors.phone}>
          <input id={fid("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" className={fieldBase} value={values.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone", true)} />
        </Field>
        <Field id={fid("interest")} label="I’m interested in" error={errors.interest}>
          <select id={fid("interest")} name="interest" className={`${fieldBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M3 6l5 5 5-5%22 fill=%22none%22 stroke=%22%230d1626%22 stroke-width=%221.6%22/></svg>')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`} value={values.interest} onChange={(e) => set("interest", e.target.value as Interest)} aria-invalid={!!errors.interest} aria-describedby={describedBy("interest")} required>
            <option value="">Choose one</option>
            {interests.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
        </Field>
      </div>

      {values.interest === "playing" ? (
        <fieldset className="mt-6" aria-describedby={errors.experience ? `${fid("experience")}-error` : undefined}>
          <legend className="text-small font-semibold">How much rugby have you played?</legend>
          {errors.experience ? <p id={`${fid("experience")}-error`} className="mt-1 font-semibold text-red-deep">{errors.experience}</p> : null}
          <div id={fid("experience")} tabIndex={-1} className="mt-3 grid gap-3 outline-none sm:grid-cols-3">
            {experienceLevels.map((lvl) => (
              <label key={lvl.value} className="flex cursor-pointer items-start gap-3 rounded-[12px] border border-ink/15 bg-white p-4 text-small transition-colors hover:border-ink/30 has-[:checked]:border-ink has-[:checked]:bg-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red">
                <input type="radio" name="experience" value={lvl.value} checked={values.experience === lvl.value} onChange={() => set("experience", lvl.value)} className="mt-0.5 size-4 shrink-0 accent-red" />
                <span>{lvl.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <Field id={fid("message")} label={values.interest === "other" || values.interest === "sponsorship" ? "Your message" : "Your message (optional)"} hint={messageHints[values.interest] ?? messageHints.playing} error={errors.message} className="mt-6">
        <textarea id={fid("message")} name="message" rows={5} maxLength={2000} className={fieldBase} value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={describedBy("message", true)} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("company")}>Company</label>
        <input id={fid("company")} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-small">
          <input id={fid("consent")} type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-red" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${fid("consent")}-error` : undefined} />
          <span>
            I’m happy for Carrington RUFC to use these details to reply to me. See the{" "}
            <a href="/privacy" className="link font-semibold">privacy notice</a>.
          </span>
        </label>
        {errors.consent ? <p id={`${fid("consent")}-error`} className="mt-2 font-semibold text-red-deep">{errors.consent}</p> : null}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</Button>
        {!FORM_ENDPOINT ? <p className="text-small text-muted">This opens your email app with the message ready to send.</p> : null}
      </div>
    </form>
  );
}

function Field({ id, label, hint, error, children, className = "" }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-small font-semibold">{label}</label>
      {hint ? <p id={`${id}-hint`} className="mt-0.5 text-small text-muted">{hint}</p> : null}
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 text-small font-semibold text-red-deep">{error}</p> : null}
    </div>
  );
}
