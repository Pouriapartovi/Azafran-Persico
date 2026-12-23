import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { alternates, isLocale } from "@/lib/i18n";
import { fill } from "@/lib/i18n/config";
import { legal } from "@/lib/i18n/legal";
import { site } from "@/lib/site";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const p = legal[params.locale].privacy;
  return { title: p.title, description: p.description, alternates: alternates(params.locale, "/privacy"), robots: { index: false, follow: true } };
}

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const l = legal[params.locale];
  const p = l.privacy;
  // Until the owner gives the legal name, NIF and email, these show as PENDIENTE and the page must not go live.
  const pending = `[${l.pending}]`;
  const vars = {
    owner: site.legal.owner || pending,
    nif: site.legal.nif || pending,
    email: site.legal.email || pending,
    address: `${site.address.street}, ${site.address.city}`,
  };
  return (
    <LegalPage title={p.title} updated={p.updated}>
      {p.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((t) => <p key={t} className="mt-3">{fill(t, vars)}</p>)}
        </section>
      ))}
    </LegalPage>
  );
}
