"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "./locale-provider";
import { localHref } from "@/lib/i18n/config";
import { legal } from "@/lib/i18n/legal";
import { applyChoice, OPEN_SETTINGS_EVENT, readChoice, saveChoice } from "@/lib/ads";

// Cookie notice. Shown until the visitor accepts or rejects; the footer "Cookies" button brings it back.
// Not a modal: the page stays usable, and closing is not possible without choosing.
export function CookieConsent() {
  const { locale } = useLocale();
  const c = legal[locale].banner;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);

  // While open, tell the page how tall the banner is, so the home hero can sit above it on phones.
  useEffect(() => {
    const root = document.documentElement;
    if (!open || !box.current) { delete root.dataset.cookieBanner; root.style.removeProperty("--cookie-h"); return; }
    root.dataset.cookieBanner = "open";
    const el = box.current;
    const ro = new ResizeObserver(() => root.style.setProperty("--cookie-h", `${Math.ceil(el.getBoundingClientRect().height)}px`));
    ro.observe(el);
    return () => { ro.disconnect(); delete root.dataset.cookieBanner; root.style.removeProperty("--cookie-h"); };
  }, [open]);

  useEffect(() => {
    const saved = readChoice();
    if (saved) applyChoice(saved);
    else setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;
  const choose = (v: "granted" | "denied") => { saveChoice(v); setOpen(false); };
  // Both choices share one style: same size, same colour, same weight, side by side.
  const btn = "cta text-[0.95rem] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

  return (
    <section
      ref={box}
      role="region"
      aria-labelledby="cookie-title"
      className="fixed inset-x-2 bottom-2 z-[75] mx-auto max-w-[34rem] border border-line bg-paper px-3 pb-1.5 pt-2.5 text-ink shadow-[0_10px_40px_rgba(0,0,0,0.18)] sm:inset-x-auto sm:end-5 sm:bottom-5 sm:p-5"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Label hidden on phones to save space; screen readers still announce it. */}
      <h2 id="cookie-title" className="sr-only sm:not-sr-only"><span className="eyebrow mb-2 block">{c.title}</span></h2>
      <p className="text-[0.875rem] leading-snug text-ink-soft sm:text-[0.9rem]">
        {c.text}{" "}
        <Link href={localHref(locale, "/cookies")} className="underline underline-offset-2 transition-colors hover:text-accent">{c.policy}</Link>{c.after}
      </p>
      <div className="mt-1 flex gap-8 sm:mt-2">
        <button type="button" className={btn} onClick={() => choose("granted")}>{c.accept}</button>
        <button type="button" className={btn} onClick={() => choose("denied")}>{c.reject}</button>
      </div>
    </section>
  );
}

// Footer button that reopens the choice.
export function CookieSettingsButton({ label, className = "transition-colors hover:text-accent" }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>
      {label}
    </button>
  );
}
