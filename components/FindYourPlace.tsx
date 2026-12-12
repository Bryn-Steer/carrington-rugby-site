"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Arrow } from "./ui";

/**
 * Find your place: a two-question guide to the right first step.
 * Nothing is stored or sent. The answer links to the enquiry form with the
 * relevant options already chosen (via query string, no personal data).
 */

type Path = "new" | "returning" | "experienced" | "volunteer" | "sponsor";
type Worry = "fitness" | "contact" | "people" | "kit";

const paths: { value: Path; label: string; hint: string }[] = [
  { value: "new", label: "I’ve never played", hint: "Curious, a bit nervous, keen to try" },
  { value: "returning", label: "I played years ago", hint: "School, university or another club" },
  { value: "experienced", label: "I play now", hint: "New to the area or looking for a club" },
  { value: "volunteer", label: "I’d rather help out", hint: "Matchdays, coaching, photos, admin" },
  { value: "sponsor", label: "I run a local business", hint: "Shirts, pitch side, socials" },
];

const worries: { value: Worry; label: string; answer: string }[] = [
  { value: "fitness", label: "My fitness", answer: "Nobody expects you to arrive fit. Fitness comes from turning up, and you go at your own pace in every drill." },
  { value: "contact", label: "Contact and getting hurt", answer: "New players learn to tackle and fall safely before any contact. No one is thrown in before they and the coaches feel ready." },
  { value: "people", label: "Not knowing anyone", answer: "Tell us you’re coming and someone will be looking out for you. Most of the squad started out not knowing anyone either." },
  { value: "kit", label: "Kit and cost", answer: "Trying it costs nothing. Old shorts, a top you don’t mind getting muddy, boots if you have them and a gum shield before contact." },
];

const results: Record<Path, { title: string; body: string; cta: { label: string; href: string }; aside?: string }> = {
  new: {
    title: "Start with one Wednesday.",
    body: "You don’t need to know the rules, own the kit or be fit. The first session starts with handling and movement, and experienced players will look after you.",
    cta: { label: "Tell us you’re coming", href: "/membership?interest=playing&experience=never#enquire" },
    aside: "What actually happens on a first night",
  },
  returning: {
    title: "It comes back quicker than you think.",
    body: "Plenty of the squad came back after years away. Train at your own pace on Wednesdays and build back towards a Saturday when you’re ready.",
    cta: { label: "Tell us you’re coming back", href: "/membership?interest=playing&experience=returning#enquire" },
    aside: "What training looks like now",
  },
  experienced: {
    title: "Come and meet the squad.",
    body: "Come to a Wednesday session, meet the captain and coaches, and you could be in contention for Saturday within weeks, subject to RFU registration.",
    cta: { label: "Get in touch about playing", href: "/membership?interest=playing&experience=experienced#enquire" },
    aside: "Fixtures and results",
  },
  volunteer: {
    title: "The club runs on people like you.",
    body: "No rugby experience needed. One Saturday a month on the gate, a camera at a match or a hand with admin makes a real difference.",
    cta: { label: "Offer to help", href: "/volunteer#offer" },
  },
  sponsor: {
    title: "Put your name on the red and gold.",
    body: "Shirt, pitch-side and digital partnerships for local businesses, shaped around your budget and what you want people to know about you.",
    cta: { label: "Start a conversation", href: "/sponsors#enquire" },
  },
};

const asideHref: Partial<Record<Path, string>> = { new: "/training", returning: "/training", experienced: "/fixtures" };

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
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Questions */}
      <div className="lg:col-span-6">
        <fieldset>
          <legend className="label flex items-center gap-3 text-stone">
            <span className="text-red-deep">01</span> Which sounds most like you?
          </legend>
          <div className="mt-5 border-t border-midnight/15">
            {paths.map((p) => (
              <label key={p.value} className="group relative flex cursor-pointer items-center gap-5 border-b border-midnight/15 py-4 transition-colors has-[:checked]:text-red-deep has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red sm:py-5">
                <input type="radio" name={`${id}-path`} value={p.value} checked={path === p.value} onChange={() => choose(p.value)} className="peer sr-only" />
                <span aria-hidden="true" className="relative grid size-6 shrink-0 place-items-center rounded-full border border-current">
                  <span className="size-3 scale-0 rounded-full bg-red transition-transform duration-300 ease-[var(--ease-out)] group-has-[:checked]:scale-100" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-none font-bold tracking-[-0.02em] [font-variation-settings:'wdth'_75,'opsz'_48] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5">{p.label}</span>
                  <span className="mt-1.5 block text-[0.95rem] text-stone">{p.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {isPlayer ? (
          <fieldset className="mt-12" data-reveal="fade">
            <legend className="label flex items-center gap-3 text-stone">
              <span className="text-red-deep">02</span> Anything on your mind? <span className="normal-case tracking-normal">(optional)</span>
            </legend>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {worries.map((w) => (
                <label key={w.value} className="cursor-pointer border border-midnight/25 px-4 py-2.5 text-[0.95rem] font-medium transition-colors hover:border-midnight has-[:checked]:border-midnight has-[:checked]:bg-midnight has-[:checked]:text-bone has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red">
                  <input type="checkbox" className="sr-only" checked={worried.includes(w.value)} onChange={() => toggleWorry(w.value)} />
                  {w.label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
      </div>

      {/* Answer */}
      <div className="lg:col-span-5 lg:col-start-8">
        <div aria-live="polite" className="lg:sticky lg:top-28">
          {result ? (
            <div key={path} className="fyp-result on-dark bg-midnight p-7 text-bone sm:p-10">
              <p className="label text-gold">Your first step</p>
              <h3 className="mt-5 text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[0.9]">{result.title}</h3>
              <p className="mt-5 text-fog">{result.body}</p>
              {isPlayer && worried.length ? (
                <ul className="mt-6 space-y-4 border-t border-white/12 pt-6">
                  {worries.filter((w) => worried.includes(w.value)).map((w) => (
                    <li key={w.value}>
                      <p className="label text-fog-2">{w.label}</p>
                      <p className="mt-1.5 text-bone">{w.answer}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              <Link href={result.cta.href} className="btn-fill group mt-8 flex min-h-14 items-center justify-between bg-red px-6 font-semibold text-bone [--fill:var(--color-bone)] hover:text-midnight focus-visible:text-midnight">
                {result.cta.label} <Arrow />
              </Link>
              {path && asideHref[path] && result.aside ? (
                <Link href={asideHref[path]!} className="group mt-5 inline-flex items-center gap-3 text-fog hover:text-bone">
                  <span className="link">{result.aside}</span> <Arrow className="w-4" />
                </Link>
              ) : null}
            </div>
          ) : (
            <div className="border border-midnight/15 p-7 sm:p-10">
              <p className="voice text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.05] text-midnight">
                Pick the one that fits, and we’ll point you to the right first step.
              </p>
              <p className="mt-4 text-stone">No sign-up and nothing stored. It takes ten seconds.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
