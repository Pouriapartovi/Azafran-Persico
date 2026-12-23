"use client";

import { useEffect, useState } from "react";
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
  // Both buttons share one style: same size, same weight, side by side.
  const btn = "h-11 flex-1 border border-ink bg-ink px-5 text-sm text-white transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-deep";

  return (
    <section
      role="region"
      aria-labelledby="cookie-title"
      className="fixed inset-x-2 bottom-2 z-[75] mx-auto max-w-[34rem] border border-line bg-paper px-3 py-3 text-ink shadow-[0_10px_40px_rgba(0,0,0,0.18)] sm:inset-x-auto sm:end-5 sm:bottom-5 sm:p-5"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Label hidden on phones to save space; screen readers still announce it. */}
      <h2 id="cookie-title" className="sr-only sm:not-sr-only"><span className="eyebrow mb-2 block">{c.title}</span></h2>
      <p className="text-[0.875rem] leading-snug text-ink-soft sm:text-[0.9rem]">
        {c.text}{" "}
        <Link href={localHref(locale, "/cookies")} className="underline underline-offset-2 hover:text-ink">{c.policy}</Link>
      </p>
      <div className="mt-2.5 flex gap-2.5 sm:mt-3 sm:gap-3">
        <button type="button" className={btn} onClick={() => choose("granted")}>{c.accept}</button>
        <button type="button" className={btn} onClick={() => choose("denied")}>{c.reject}</button>
      </div>
    </section>
  );
}

// Footer button that reopens the choice.
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="hover:text-ink" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>
      {label}
    </button>
  );
}
