import type { ReactNode } from "react";

// Plain text page for the cookie and privacy policies.
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="container max-w-3xl pb-24 pt-36 md:pb-32 md:pt-44">
      <h1 className="font-display text-display-md font-light leading-tight text-ink">{title}</h1>
      <p className="mt-4 text-sm text-ink-soft">{updated}</p>
      <div className="mt-12 space-y-10 text-[1.02rem] leading-relaxed text-ink-soft [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">{children}</div>
    </article>
  );
}
