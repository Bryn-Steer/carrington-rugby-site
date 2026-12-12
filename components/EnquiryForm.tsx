"use client";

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
  type Interest,
} from "@/lib/enquiry";
import { Button } from "./ui";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent-endpoint" | "sent-mailto" | "failed";

const fieldBase =
  "mt-2 block w-full border-2 border-navy/25 bg-white px-4 py-3 text-navy placeholder:text-slate/70 focus:border-navy focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-scarlet aria-[invalid=true]:border-scarlet";

export function EnquiryForm({ to, defaultInterest = "", heading = "Send us a message" }: { to: string; defaultInterest?: Interest | ""; heading?: string }) {
  const id = useId();
  const [values, setValues] = useState<Enquiry>({ ...emptyEnquiry, interest: defaultInterest });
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
      <div ref={doneRef} tabIndex={-1} role="status" className="border-l-8 border-gold bg-chalk p-8 outline-none">
        <h3 className="text-heading uppercase">{status === "sent-endpoint" ? "Message sent" : "Message ready to send"}</h3>
        {status === "sent-endpoint" ? (
          <p className="mt-3 text-slate">Thanks, {values.name.split(" ")[0] || "there"}. Someone from the club will reply to {values.email}.</p>
        ) : (
          <p className="mt-3 text-slate">
            Your email app should have opened with your message filled in. Press send there to reach the club. If nothing opened, email{" "}
            <a className="link font-semibold text-navy" href={mailtoHref(to, values)}>{to}</a> directly.
          </p>
        )}
        <button type="button" className="link mt-5 font-semibold" onClick={() => { setValues({ ...emptyEnquiry, interest: defaultInterest }); setStatus("idle"); }}>
          Start a new message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`} className="on-light">
      <h3 id={`${id}-title`} className="text-heading uppercase">{heading}</h3>
      <p className="mt-2 text-slate">Fields marked optional can be left blank.</p>

      {errorList.length ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 border-l-8 border-scarlet bg-scarlet/5 p-5 outline-none">
          <h4 className="font-display text-2xl font-extrabold uppercase">Check {errorList.length === 1 ? "this answer" : `these ${errorList.length} answers`}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([key, msg]) => (
              <li key={key}><a className="link text-scarlet-deep" href={`#${fid(key)}`}>{msg}</a></li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === "failed" ? (
        <p role="alert" className="mt-6 border-l-8 border-scarlet bg-scarlet/5 p-5">
          The message didn’t send. Check your connection and try again, or email <a className="link font-semibold" href={`mailto:${to}`}>{to}</a>.
        </p>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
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
          <select id={fid("interest")} name="interest" className={`${fieldBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M3 6l5 5 5-5%22 fill=%22none%22 stroke=%22%2312203a%22 stroke-width=%222.5%22/></svg>')] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`} value={values.interest} onChange={(e) => set("interest", e.target.value as Interest)} aria-invalid={!!errors.interest} aria-describedby={describedBy("interest")} required>
            <option value="">Choose one</option>
            {interests.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
        </Field>
      </div>

      {values.interest === "playing" ? (
        <fieldset className="mt-6" aria-describedby={errors.experience ? `${fid("experience")}-error` : undefined}>
          <legend className="font-semibold">How much rugby have you played?</legend>
          {errors.experience ? <p id={`${fid("experience")}-error`} className="mt-1 font-semibold text-scarlet-deep">{errors.experience}</p> : null}
          <div id={fid("experience")} tabIndex={-1} className="mt-3 grid gap-3 outline-none sm:grid-cols-3">
            {experienceLevels.map((lvl) => (
              <label key={lvl.value} className="flex cursor-pointer items-start gap-3 border-2 border-navy/25 p-4 has-[:checked]:border-navy has-[:checked]:bg-chalk">
                <input type="radio" name="experience" value={lvl.value} checked={values.experience === lvl.value} onChange={() => set("experience", lvl.value)} className="mt-1 size-5 accent-scarlet" />
                <span>{lvl.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <Field id={fid("message")} label={values.interest === "other" || values.interest === "sponsorship" ? "Your message" : "Your message (optional)"} hint="Anything we should know: questions, injuries, when you’d like to start." error={errors.message} className="mt-6">
        <textarea id={fid("message")} name="message" rows={5} maxLength={2000} className={fieldBase} value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={describedBy("message", true)} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("company")}>Company</label>
        <input id={fid("company")} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input id={fid("consent")} type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 shrink-0 accent-scarlet" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${fid("consent")}-error` : undefined} />
          <span>
            I’m happy for Carrington RUFC to use these details to reply to me. See the{" "}
            <a href="/privacy" className="link font-semibold">privacy notice</a>.
          </span>
        </label>
        {errors.consent ? <p id={`${fid("consent")}-error`} className="mt-2 font-semibold text-scarlet-deep">{errors.consent}</p> : null}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</Button>
        {!FORM_ENDPOINT ? <p className="text-sm text-slate">This opens your email app with the message ready to send.</p> : null}
      </div>
    </form>
  );
}

function Field({ id, label, hint, error, children, className = "" }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-semibold">{label}</label>
      {hint ? <p id={`${id}-hint`} className="mt-0.5 text-sm text-slate">{hint}</p> : null}
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 font-semibold text-scarlet-deep">{error}</p> : null}
    </div>
  );
}
