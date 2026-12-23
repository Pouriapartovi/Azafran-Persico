import type { ReactNode } from "react";

// Plain text page for the cookie and privacy policies.
// A dark band at the top, like the other pages' heroes, so the white header stays readable.
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article>
      <header className="bg-ink pb-12 pt-40 text-white md:pb-16 md:pt-48">
        <div className="container max-w-3xl">
          <h1 className="font-display text-display-md font-light leading-tight">{title}</h1>
          <p className="mt-4 text-sm text-white/70">{updated}</p>
        </div>
      </header>
      <div className="container max-w-3xl space-y-10 pb-24 pt-14 text-[1.02rem] leading-relaxed text-ink-soft md:pb-32 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">{children}</div>
    </article>
  );
}
