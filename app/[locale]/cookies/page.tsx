import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { alternates, isLocale } from "@/lib/i18n";
import { legal } from "@/lib/i18n/legal";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const c = legal[params.locale].cookies;
  return { title: c.title, description: c.description, alternates: alternates(params.locale, "/cookies"), robots: { index: false, follow: true } };
}

export default function CookiesPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const l = legal[params.locale];
  const c = l.cookies;
  return (
    <LegalPage title={c.title} updated={c.updated}>
      <p>{c.intro}</p>
      {/* Phones: one card per cookie. Larger screens: a table. */}
      <ul className="space-y-4 sm:hidden">
        {c.rows.map((r) => (
          <li key={r[0]} className="border border-line p-4">
            <p className="font-mono text-[0.8rem] text-ink" dir="ltr">{r[0]}</p>
            <dl className="mt-2 space-y-1 text-sm">
              {r.slice(1).map((cell, i) => <div key={i}><dt className="inline text-ink">{c.tableHead[i + 1]}: </dt><dd className="inline">{cell}</dd></div>)}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[36rem] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-ink/30 text-ink">{c.tableHead.map((h) => <th key={h} scope="col" className="py-3 pe-4 text-start font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r[0]} className="border-b border-line align-top">
                {r.map((cell, i) => <td key={i} className={i === 0 ? "py-3 pe-4 font-mono text-[0.8rem] text-ink" : "py-3 pe-4"} dir={i === 0 ? "ltr" : undefined}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {c.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((p) => <p key={p} className="mt-3">{p}</p>)}
        </section>
      ))}
      <section>
        <p>{c.change}</p>
        <p className="mt-5 inline-block border border-ink px-5 py-3 text-ink"><CookieSettingsButton label={l.banner.title} /></p>
      </section>
    </LegalPage>
  );
}
