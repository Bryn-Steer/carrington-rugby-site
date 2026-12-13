"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Arrow } from "./ui";

/**
 * Find your place: a short guide to the right first step.
 * Nothing is stored or sent. The answer links to the enquiry form with the
 * relevant options already chosen (via query string, no personal data).
 */

type Path = "new" | "returning" | "experienced" | "volunteer" | "sponsor";
type Worry = "fitness" | "contact" | "people" | "kit";

const paths: { value: Path; label: string; hint: string }[] = [
  { value: "new", label: "I’ve never played", hint: "Curious and keen to try" },
  { value: "returning", label: "I played years ago", hint: "School, university or another club" },
  { value: "experienced", label: "I play now", hint: "New to the area or looking for a club" },
  { value: "volunteer", label: "I’d like to help out", hint: "Matchdays, coaching, photos, admin" },
  { value: "sponsor", label: "I run a local business", hint: "Shirts, pitch side, socials" },
];

const worries: { value: Worry; label: string; answer: string }[] = [
  { value: "fitness", label: "My fitness", answer: "Nobody expects you to arrive fit. Fitness comes from turning up, and you go at your own pace in every drill." },
  { value: "contact", label: "Contact", answer: "New players learn to tackle and fall safely before any contact. No one is rushed in before they and the coaches feel ready." },
  { value: "people", label: "Not knowing anyone", answer: "Tell us you’re coming and someone will look out for you. Most of the squad started out not knowing anyone either." },
  { value: "kit", label: "Kit and cost", answer: "Trying it costs nothing. Old shorts, a top you don’t mind getting muddy, boots if you have them, and a gum shield before contact." },
];

const results: Record<Path, { title: string; body: string; cta: { label: string; href: string }; aside?: { label: string; href: string } }> = {
  new: {
    title: "Start with one Wednesday.",
    body: "You don’t need to know the rules, own the kit or be fit. The first session starts with handling and movement, and experienced players will look after you.",
    cta: { label: "Tell us you’re coming", href: "/membership?interest=playing&experience=never#enquire" },
    aside: { label: "What happens on a first night", href: "/training" },
  },
  returning: {
    title: "It comes back quicker than you think.",
    body: "Plenty of the squad came back after years away. Train at your own pace on Wednesdays and build towards a Saturday when you’re ready.",
    cta: { label: "Tell us you’re coming back", href: "/membership?interest=playing&experience=returning#enquire" },
    aside: { label: "What training looks like", href: "/training" },
  },
  experienced: {
    title: "Come and meet the squad.",
    body: "Come to a Wednesday session and meet the captain and coaches. You could be playing within weeks, subject to RFU registration.",
    cta: { label: "Get in touch about playing", href: "/membership?interest=playing&experience=experienced#enquire" },
    aside: { label: "Fixtures and results", href: "/fixtures" },
  },
  volunteer: {
    title: "The club runs on people like you.",
    body: "No rugby experience needed. A Saturday on the gate, a camera at a match or a hand with admin makes a real difference.",
    cta: { label: "Offer to help", href: "/volunteer#offer" },
  },
  sponsor: {
    title: "Support your local club.",
    body: "Shirt, pitch-side and digital partnerships for local businesses, shaped around your budget.",
    cta: { label: "Start a conversation", href: "/sponsors#enquire" },
  },
};

export function FindYourPlace() {
  const id = useId();
  const [path, setPath] = useState<Path | null>(null);
  const [worried, setWorried] = useState<Worry[]>([]);
  const isPlayer = path === "new" || path === "returning" || path === "experienced";

  const choose = (p: Path) => {
    setPath(p);
    setWorried([]);
  };
  const toggleWorry = (w: Worry) => setWorried((list) => (list.includes(w) ? list.filter((x) => x !== w) : [...list, w]));
  const result = path ? results[path] : null;

  return (
    <div className="on-light rounded-[var(--radius-lg)] bg-white p-5 text-ink shadow-[0_30px_80px_-40px_rgba(13,22,38,0.55)] sm:p-8">
      <fieldset>
        <legend className="flex w-full items-baseline justify-between gap-4">
          <span className="text-h3">Which sounds most like you?</span>
        </legend>
        <p className="mt-1 text-small text-muted">No sign-up, nothing stored.</p>
        <div className="mt-6 grid gap-2.5">
          {paths.map((p) => (
            <label
              key={p.value}
              className="group flex cursor-pointer items-center gap-4 rounded-[14px] border border-line px-4 py-3.5 transition-[border-color,background-color] duration-200 hover:border-ink/30 has-[:checked]:border-ink has-[:checked]:bg-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red"
            >
              <input type="radio" name={`${id}-path`} value={p.value} checked={path === p.value} onChange={() => choose(p.value)} className="peer sr-only" />
              <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border border-ink/30 transition-colors group-has-[:checked]:border-red">
                <span className="size-2.5 scale-0 rounded-full bg-red transition-transform duration-300 ease-[var(--ease-out)] group-has-[:checked]:scale-100" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold tracking-[-0.01em]">{p.label}</span>
                <span className="block text-small text-muted">{p.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {isPlayer ? (
        <fieldset className="fyp-result mt-6">
          <legend className="text-small font-semibold">Anything on your mind? <span className="font-normal text-muted">(optional)</span></legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {worries.map((w) => (
              <label key={w.value} className="cursor-pointer rounded-full border border-line px-3.5 py-2 text-small font-medium transition-colors hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red">
                <input type="checkbox" className="sr-only" checked={worried.includes(w.value)} onChange={() => toggleWorry(w.value)} />
                {w.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div aria-live="polite">
        {result ? (
          <div key={path} className="fyp-result mt-6 rounded-[18px] bg-paper p-5 sm:p-6">
            <p className="text-small font-semibold text-red-deep">Your first step</p>
            <h3 className="mt-2 text-h3">{result.title}</h3>
            <p className="mt-2 text-small text-muted">{result.body}</p>
            {isPlayer && worried.length ? (
              <ul className="mt-4 space-y-3 border-t border-line pt-4">
                {worries.filter((w) => worried.includes(w.value)).map((w) => (
                  <li key={w.value} className="text-small">
                    <span className="font-semibold">{w.label}. </span>
                    <span className="text-muted">{w.answer}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={result.cta.href} className="btn btn-red">{result.cta.label} <Arrow /></Link>
              {result.aside ? (
                <Link href={result.aside.href} className="group inline-flex items-center gap-2 text-small font-semibold">
                  <span className="link">{result.aside.label}</span> <Arrow className="size-3.5" />
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
