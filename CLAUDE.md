# Azafrán Pérsico website: project memory

Read this first in every session. It holds everything decided so far, so nothing has to be asked again.
The positioning and SEO/GEO plan lives in `docs/positioning-seo-brief.md`.

## The restaurant (facts, never change without the owner)

- Azafrán Pérsico, Persian-Mediterranean restaurant. Carrer de Girona 127, corner of Carrer de Mallorca 317, 08037 Barcelona (Dreta de l'Eixample).
- Phone AND WhatsApp: 627 99 85 68 (`tel:+34627998568`, `https://wa.me/34627998568`). Since Dec 2026 WhatsApp uses the same number as calls.
- Never use 628 21 70 19 or 665 42 12 88 anywhere (old numbers, removed).
- Instagram @azafran_persico. Google Business Profile: https://share.google/m4vY4dTAqu8SILDt8
- Live site: https://www.azafranpersico.com (Vercel). Also https://azafran-persico.vercel.app (use this one to verify deploys; the sandbox cannot reach azafranpersico.com, google.com or wa.me).
- Google rating around 4.8. Prices are premium. Menu data with real prices is in `lib/carta.ts`: the only source of truth for dishes and prices.

## Positioning (agreed with the owner)

- **Kababí:** in Iran the place that gets kebab right is called a kababi (کبابی). We don't cook the whole Persian repertoire. We focus on Persian kebabs and special plates (kubideh, solomillo, jujeh/pollo al azafrán, mixto, Plato Soltani "El Rey de los Kebabs", cordero) and do them properly. Not only kubideh: all of them.
- **Saffron:** saffron is in the name. Iranian saffron, threads, never powder. It goes in the rice, the chicken (also the salad chicken), the lamb, the paella and the Persian-style wings. Hero headline: "Aquí, la comida se hace con azafrán."
- **Barcelona side:** tapas, good product and paella to share.
- **Audience:** mainly locals, people who work nearby, residents (company dinners, groups, birthdays). Also Iranians (fa pages, "کبابی"), tourists, walk-in tapas customers.
- **Master tagline (footer):** "Persia y Mediterráneo, en una mesa del Eixample."
- Groups/eventos: 10% off for groups, plus special dishes or desserts on request. Code PERSA10 = 10% off the bill when said at ordering (not stackable with the group 10%). PERSA15 was an earlier Instagram ad code.

## Writing rules (strict)

- Never invent prices, reviews, ratings, capacity, awards or claims. Ask the owner.
- Sound human. No em dashes. No AI phrasing ("delve", "elevate", "vibrant", "hidden gem", "savor", "experience"...).
- No "Persian stews" (we don't serve them). Never "kebab" alone in copy: "kebab persa", "kubideh", "kebabs persas a la brasa".
- Spanish: natural Barcelona Spanish, tú-form. Persian (fa): written natively, not translated, with Persian digits; Spanish place names as Iranians say them (جیرونا، مایورکا). Brand name stays "Azafrán Pérsico" in every language.
- Yogurt is Greek yogurt ("Yogur griego"); don't add transliterations like "(mast)" in other languages.
- Reply to the owner in their language (English, sometimes Persian). They are learning SEO: explain each SEO step with a short "Lesson" note.

## Codebase

- Next.js 14 App Router, TypeScript, Tailwind, Framer Motion, Lenis, next/image, lucide-react, zod, @vercel/analytics.
- Work ONLY on branch `nextjs-site` (deployed by Vercel). `main` holds the old static site: never touch it. A fresh container may open on `main`: run `git checkout nextjs-site && npm ci` first.
- Locales: es (default), en, ca, fr, fa (RTL). Routes `app/[locale]/` : home, menu, reservations, contact, eventos, our-story, journal.
- Texts: `lib/i18n/dictionaries/{es,en,ca,fr,fa}.ts` (meta, nav, footer...), `lib/i18n/extra.ts` (home, book, carta, journal; object ends with `} satisfies Record<Locale, unknown>;`), `lib/i18n/events.ts` (eventos page).
- `lib/site.ts`: phone, WhatsApp, address, mapsLink, mapsEmbed. All links read from here.
- `lib/carta.ts`: SECTIONS, DISHES (names `L` = [es,en,ca,fr,fa]), photos in `public/img/dishes/{photo}.jpg`, optional `sub: "sides" | "desserts"`.
- SEO pieces: title template `%s · Azafrán Pérsico`; `alternates()` gives canonical + hreflang; sitemap; JSON-LD (Restaurant, FAQPage + Breadcrumb on eventos).
  - The home title starts with the restaurant's name in every language. Keep it that way: we compete with the old .online site for our own name.
  - Say "persa e iraní" (Persian and Iranian) in the home title, description and first text block.
  - When page texts change, update `UPDATED` in `app/sitemap.ts`, or the story's `date` in `lib/journal.ts`.
- Analytics: `components/site-analytics.tsx` tracks WhatsApp/Phone/Directions clicks and "Booking form sent".

## Deploy loop

1. `npm run build` then `npm run lint`.
2. Commit with the session's attribution trailer lines.
3. `git push -q origin nextjs-site`
4. Verify: `timeout 300 bash -c 'until curl -s https://azafran-persico.vercel.app/<path> | grep -q "<marker>"; do sleep 10; done'` (hero words are separate spans: grep the `<title>` or another plain string).

## Open items

- Owner to do: enable Vercel Analytics; request indexing for /es, /en, /es/menu, /es/eventos, /fa in Search Console; set GBP website to /es; link in Instagram bio and Glovo; fix Google Ads final URL; update WhatsApp number on GBP/Instagram/Glovo/TripAdvisor; brief staff on group 10% and PERSA10; send Search Console Queries screenshot late January.
- Offered: native Persian rewrite of menu page, our-story and journal; menú del día page (need days, hours, courses, what €17 includes); FAQ page (need: halal?, vegetarian options, cards, kids, terrace all year, nearest metro); photos for sides/desserts tile.
