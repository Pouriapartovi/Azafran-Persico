"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Search, Star, X } from "lucide-react";
import { useLocale } from "../locale-provider";
import { extra } from "@/lib/i18n/extra";
import { DISHES, DRINKS, DRINK_GROUPS, DRINK_SECTIONS, NOTES, SECTIONS, SUBS, dishPhoto, price, tr, type Dish, type Drink, type Option } from "@/lib/carta";
import { cn } from "@/lib/utils";

// Badges sit next to the dish name, each kind in its own colour.
const BADGE_STYLE: Record<string, string> = {
  top: "bg-accent text-white",
  pop: "bg-rose-soft text-rose",
  try: "bg-accent-soft text-accent",
  meat: "bg-paper-deep text-ink",
};

type Lenis = { stop: () => void; start: () => void; scrollTo: (t: Element | number, o?: { offset?: number; immediate?: boolean }) => void };
const lenis = () => (typeof window !== "undefined" ? (window as unknown as { __lenis?: Lenis }).__lenis : undefined);
const EASE = [0.22, 1, 0.36, 1] as const;
const STORE = "azafran-order-v1";

type Item = { id: string; name: string; es: string; opt?: string; optEs?: string; price: number; photo?: string };

// Finds the name, option and price for an order line key like "croquetas~jamon".
function useItem() {
  const { locale } = useLocale();
  return useCallback(
    (key: string): Item | null => {
      const [id, ok] = key.split("~");
      const d: Dish | Drink | undefined = DISHES.find((v) => v.id === id) ?? DRINKS.find((v) => v.id === id);
      if (!d) return null;
      const opts: Option[] | undefined = "options" in d ? d.options?.list : (d as Drink).sizes;
      const o = ok !== undefined ? opts?.find((v) => v.key === ok) : undefined;
      return {
        id, name: tr(d.name, locale), es: tr(d.name, "es"),
        opt: o ? tr(o.label, locale) : undefined, optEs: o ? tr(o.label, "es") : undefined,
        price: o?.price ?? d.price, photo: "photo" in d ? dishPhoto(d.photo) : undefined,
      };
    },
    [locale]
  );
}

function Stepper({ qty, onAdd, onRemove, label, compact }: { qty: number; onAdd: () => void; onRemove: () => void; label: string; compact?: boolean }) {
  const { locale } = useLocale();
  const c = extra(locale).carta;
  if (!qty) {
    return (
      <button type="button" onClick={onAdd} className={cn("inline-flex items-center gap-2 border border-ink/80 font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-transparent hover:bg-saffron hover:text-white", compact ? "h-10 px-3 text-[0.7rem]" : "h-11 px-4 text-[0.72rem]")} aria-label={`${c.add}: ${label}`}>
        <Plus className="h-3.5 w-3.5" /> {c.add}
      </button>
    );
  }
  return (
    <div className={cn("inline-flex items-center bg-saffron text-white", compact ? "h-10" : "h-11")}>
      <button type="button" onClick={onRemove} className="flex h-full w-10 items-center justify-center hover:text-white/70" aria-label={`${c.remove}: ${label}`}><Minus className="h-4 w-4" /></button>
      <span className="min-w-[1.5rem] text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={onAdd} className="flex h-full w-10 items-center justify-center hover:text-white/70" aria-label={`${c.more}: ${label}`}><Plus className="h-4 w-4" /></button>
    </div>
  );
}

function Sheet({ open, onClose, children, label, full }: { open: boolean; onClose: () => void; children: React.ReactNode; label: string; full?: boolean }) {
  useEffect(() => {
    if (!open) return;
    lenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => { lenis()?.start(); document.documentElement.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-hidden="true" tabIndex={-1} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent
            className={cn("relative max-h-[92svh] w-full overflow-y-auto bg-paper text-ink shadow-2xl", full ? "h-[100svh] max-h-none md:h-auto md:max-h-[92svh] md:max-w-2xl" : "md:max-w-xl")}
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Carta() {
  const { locale } = useLocale();
  const c = extra(locale).carta;
  const item = useItem();
  const [mode, setMode] = useState<"food" | "drinks">("food");
  const [order, setOrder] = useState<Record<string, number>>({});
  const [active, setActive] = useState(SECTIONS[0].id);
  const [table, setTable] = useState<string | null>(null);
  const [detail, setDetail] = useState<Dish | null>(null);
  const [picker, setPicker] = useState<Dish | null>(null);
  const [cart, setCart] = useState(false);
  const [waiter, setWaiter] = useState(false);
  const [q, setQ] = useState("");
  const chips = useRef<HTMLDivElement>(null);

  // Restore the order list and read the table from the address (#mesa-4, #terraza-2) or jump to a dish (#kubideh).
  useEffect(() => {
    try { const s = localStorage.getItem(STORE); if (s) setOrder(JSON.parse(s)); } catch {}
    const h = decodeURIComponent(window.location.hash.slice(1));
    const m = h.match(/^(mesa|terraza)-(\w+)$/i);
    if (m) setTable(`${m[1].toLowerCase() === "terraza" ? c.terrace : c.table} ${m[2]}`);
    else if (h) {
      const el = document.getElementById(h);
      if (el) setTimeout(() => { const l = lenis(); if (l) l.scrollTo(el, { offset: -150 }); else el.scrollIntoView(); if (el.tagName !== "SECTION") { el.classList.add("ring-1", "ring-ink"); setTimeout(() => el.classList.remove("ring-1", "ring-ink"), 2400); } }, 400);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(order)); } catch {} }, [order]);

  const add = (key: string) => setOrder((o) => ({ ...o, [key]: (o[key] || 0) + 1 }));
  const remove = (key: string) => setOrder((o) => { const n = { ...o }; if ((n[key] || 0) <= 1) delete n[key]; else n[key] -= 1; return n; });
  const qtyOf = (id: string) => Object.entries(order).reduce((s, [k, v]) => (k === id || k.startsWith(id + "~") ? s + v : s), 0);

  const lines = Object.entries(order).map(([k, n]) => ({ key: k, n, it: item(k) })).filter((l) => l.it) as { key: string; n: number; it: Item }[];
  const count = lines.reduce((s, l) => s + l.n, 0);
  const total = lines.reduce((s, l) => s + l.n * l.it.price, 0);

  // Highlight the section in view.
  const sectionIds = mode === "food" ? SECTIONS.map((s) => s.id) : DRINK_SECTIONS.map((s) => `d-${s.id}`);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-35% 0px -60% 0px" });
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, q]);
  useEffect(() => {
    const el = chips.current?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (el && chips.current) chips.current.scrollTo({ left: el.offsetLeft - chips.current.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const jump = (id: string) => { const el = document.getElementById(id); if (!el) return; const l = lenis(); if (l) l.scrollTo(el, { offset: -140 }); else el.scrollIntoView({ behavior: "smooth" }); };

  const dishAdd = (d: Dish) => (d.options ? setPicker(d) : add(d.id));

  const drinks = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? DRINKS.filter((d) => [tr(d.name, locale), tr(d.desc, locale)].join(" ").toLowerCase().includes(s)) : DRINKS;
  }, [q, locale]);

  return (
    <>
      {/* Sticky controls */}
      <div className="sticky top-16 z-30 border-b border-line bg-paper/95 backdrop-blur-xl">
        <div className="container flex items-center gap-4 pt-3">
          <div className="grid grid-cols-2 border border-ink/15 p-1" role="group">
            {(["food", "drinks"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setActive(m === "food" ? SECTIONS[0].id : `d-${DRINK_SECTIONS[0].id}`); window.scrollTo({ top: (document.getElementById("carta-top")?.offsetTop ?? 0) - 72 }); }}
                className={cn("h-9 px-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors", mode === m ? "bg-saffron text-white" : "text-ink-soft hover:text-ink")}>
                {m === "food" ? c.food : c.drinks}
              </button>
            ))}
          </div>
          {table && <span className="ms-auto bg-saffron px-3 py-1.5 text-sm text-white">{table}</span>}
        </div>
        <div ref={chips} className="no-scrollbar container flex gap-1 overflow-x-auto py-3">
          {(mode === "food" ? SECTIONS.map((s) => ({ id: s.id, name: s.name })) : DRINK_SECTIONS.map((s) => ({ id: `d-${s.id}`, name: s.name }))).map((s) => (
            <button key={s.id} type="button" data-chip={s.id} onClick={() => jump(s.id)}
              className={cn("relative shrink-0 whitespace-nowrap px-3 py-2 text-[0.95rem] transition-colors", active === s.id ? "text-ink" : "text-ink-soft hover:text-ink")}>
              {tr(s.name, locale)}
              {active === s.id && <motion.span layoutId="chip-line" className="absolute inset-x-3 -bottom-px h-[2px] bg-accent" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            </button>
          ))}
        </div>
      </div>

      <div id="carta-top" className="min-h-screen pb-40">
        <div className="container max-w-5xl">
          {mode === "food" ? (
            SECTIONS.map((s) => {
              const list = DISHES.filter((d) => d.section === s.id);
              // Sections with sub-headings (sides / desserts) are split into labelled groups.
              const groups = list.some((d) => d.sub)
                ? (Object.keys(SUBS) as (keyof typeof SUBS)[]).map((k) => ({ key: k as string, label: tr(SUBS[k], locale), items: list.filter((d) => d.sub === k) })).filter((g) => g.items.length)
                : [{ key: "all", label: "", items: list }];
              return (
                <section key={s.id} id={s.id} className="scroll-mt-40 pt-16 md:pt-24" aria-labelledby={`h-${s.id}`}>
                  <div className="mb-6 flex items-end gap-5">
                    <motion.h2 id={`h-${s.id}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: EASE }} className="font-display text-[clamp(2.2rem,1.4rem+2.4vw,3.6rem)] font-light leading-none text-ink">{tr(s.name, locale)}</motion.h2>
                    <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 }} className="mb-2 h-px flex-1 origin-[0%] bg-line rtl:origin-[100%]" />
                  </div>
                  {groups.map((g) => (
                  <div key={g.key} className={g.label ? "mt-12 first:mt-6" : undefined}>
                  {g.label && (
                    <h3 className="mb-1 flex items-center gap-3 font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] font-light text-accent">
                      <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                      {g.label}
                      <span className="text-[0.95rem] text-ink-soft">({g.items.length.toLocaleString(locale === "fa" ? "fa-IR" : "en")})</span>
                      <span className="h-px flex-1 bg-accent/30" aria-hidden="true" />
                    </h3>
                  )}
                  <ul className="grid gap-x-12 md:grid-cols-2">
                    {g.items.map((d, di) => {
                      const name = tr(d.name, locale);
                      const photo = dishPhoto(d.photo);
                      return (
                        <motion.li key={d.id} id={d.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, ease: EASE, delay: (di % 2) * 0.08 }} className={cn("grid scroll-mt-40 gap-5 border-b border-line py-6", photo ? "grid-cols-[8rem_1fr] sm:grid-cols-[11rem_1fr]" : "grid-cols-1")}>
                          {photo && (
                            <button type="button" onClick={() => setDetail(d)} className="group relative aspect-[4/3] self-start overflow-hidden bg-mist" aria-label={name}>
                              <Image src={photo} alt={name} fill sizes="(min-width:640px) 176px, 128px" className="object-cover transition-transform duration-700 ease-soft group-hover:scale-110" />
                            </button>
                          )}
                          <div className="min-w-0">
                            {d.badge && <span className={cn("mb-2 inline-flex items-center gap-1 rounded-[4px] px-2 py-[0.3rem] text-[0.72rem] font-medium leading-none tracking-[0.01em]", BADGE_STYLE[d.badge])}>{d.badge === "top" && <Star className="h-3 w-3 fill-current" />}{c[d.badge]}</span>}
                            <button type="button" onClick={() => setDetail(d)} className="block text-start">
                              <h3 className="font-display text-[1.3rem] font-light leading-snug text-ink">
                                {d.persian && <span className="me-1.5 text-[0.7rem] text-ink" title={c.persian}>◆</span>}
                                {name}
                              </h3>
                            </button>
                            {d.desc && <p className="mt-1.5 line-clamp-2 text-[0.92rem] leading-relaxed text-ink-soft">{tr(d.desc, locale)}</p>}
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                              <p className="font-display text-lg text-ink">{d.options?.ask === "size" ? `${c.from} ` : ""}{price(d.price, locale)}</p>
                              {d.options ? (
                                <button type="button" onClick={() => setPicker(d)} className={cn("inline-flex h-11 items-center gap-2 border px-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors", qtyOf(d.id) ? "border-transparent bg-saffron text-white" : "border-ink/80 text-ink hover:border-transparent hover:bg-saffron hover:text-white")}>
                                  {qtyOf(d.id) ? `${c.choose} · ${qtyOf(d.id)}` : c.choose}
                                </button>
                              ) : (
                                <Stepper qty={order[d.id] || 0} onAdd={() => add(d.id)} onRemove={() => remove(d.id)} label={name} />
                              )}
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                  </div>
                  ))}
                </section>
              );
            })
          ) : (
            <>
              <label className="relative mt-10 block">
                <span className="sr-only">{c.search}</span>
                <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} className="h-14 w-full border border-line bg-mist ps-11 pe-4 text-base outline-none focus:border-ink" />
              </label>
              {drinks.length === 0 && <p className="py-12 text-center text-ink-soft">{c.none}</p>}
              {DRINK_SECTIONS.map((s) => {
                const list = drinks.filter((d) => d.section === s.id);
                if (!list.length) return null;
                let lastGroup: string | undefined;
                return (
                  <section key={s.id} id={`d-${s.id}`} className="scroll-mt-40 pt-14" aria-labelledby={`hd-${s.id}`}>
                    <div className="mb-4 flex items-end gap-5">
                      <h2 id={`hd-${s.id}`} className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)] leading-none text-ink">{tr(s.name, locale)}</h2>
                      <span className="mb-2 h-px flex-1 bg-line" />
                    </div>
                    <ul>
                      {list.map((d) => {
                        const head = d.group && d.group !== lastGroup ? tr(DRINK_GROUPS[d.group], locale) : null;
                        lastGroup = d.group;
                        const name = tr(d.name, locale);
                        return (
                          <li key={d.id}>
                            {head && <p className="eyebrow mb-1 mt-8">{head}</p>}
                            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-4">
                              <div className="min-w-0 flex-1">
                                <p className="text-[1.05rem] font-medium text-ink" dir="auto">{name}</p>
                                {d.desc && <p className="text-sm text-ink-soft" dir="auto">{tr(d.desc, locale)}</p>}
                              </div>
                              {d.sizes ? (
                                <div className="flex flex-wrap gap-2">
                                  {d.sizes.map((z) => {
                                    const key = `${d.id}~${z.key}`;
                                    const n = order[key] || 0;
                                    return (
                                      <button key={z.key} type="button" onClick={() => add(key)} onContextMenu={(e) => { e.preventDefault(); remove(key); }}
                                        className={cn("inline-flex h-10 items-center gap-2 border px-3 text-sm transition-colors", n ? "border-transparent bg-saffron text-white" : "border-ink/40 text-ink hover:border-ink")}
                                        aria-label={`${c.add}: ${name}, ${tr(z.label, locale)}`}>
                                        {tr(z.label, locale)} <b className="font-semibold">{price(z.price!, locale)}</b>{n ? <span className="text-white/70">×{n}</span> : null}
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : (
                                <div className="flex items-center gap-4">
                                  <span className="font-display text-lg">{price(d.price, locale)}</span>
                                  <Stepper compact qty={order[d.id] || 0} onAdd={() => add(d.id)} onRemove={() => remove(d.id)} label={name} />
                                </div>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </>
          )}

          <div className="mt-20 flex flex-col items-center gap-2 text-center text-sm text-ink-soft">
            <p><span className="text-ink">◆</span> {c.persian} · {c.allergens}</p>
            <p>{c.vat}</p>
          </div>
        </div>
      </div>

      {/* Order bar */}
      <AnimatePresence>
        {count > 0 && !cart && !waiter && (
          <motion.div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]" initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }} transition={{ duration: 0.5, ease: EASE }}>
            <button type="button" onClick={() => setCart(true)} className="mx-auto flex h-16 w-full max-w-lg items-center justify-between bg-saffron px-6 text-white shadow-[0_20px_50px_rgba(18,14,12,0.45)] ring-1 ring-white/10">
              <span className="flex items-center gap-3">
                <span className="flex h-7 min-w-[1.75rem] items-center justify-center bg-white px-1.5 text-sm font-semibold text-noir">{count}</span>
                <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em]">{c.order}</span>
              </span>
              <span className="font-display text-xl">{price(total, locale)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dish detail */}
      <Sheet open={!!detail} onClose={() => setDetail(null)} label={detail ? tr(detail.name, locale) : ""}>
        {detail && (
          <div>
            {detail.photo && (
              <div className="relative aspect-[4/3] bg-mist">
                <Image src={dishPhoto(detail.photo)!} alt={tr(detail.name, locale)} fill sizes="(min-width:768px) 576px, 100vw" className="object-cover" />
              </div>
            )}
            <button type="button" onClick={() => setDetail(null)} className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center bg-white/90 text-ink" aria-label={c.close}><X className="h-5 w-5" /></button>
            <div className="p-6 md:p-8">
              {detail.persian && <p className="eyebrow mb-3"><span className="text-ink">◆</span> {c.persian}</p>}
              <h3 className="font-display text-3xl leading-tight">{tr(detail.name, locale)}</h3>
              {detail.desc && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{tr(detail.desc, locale)}</p>}
              {detail.note && <p className="mt-3 italic text-ink-soft">{tr(NOTES[detail.note], locale)}</p>}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
                <p className="font-display text-2xl">{detail.options?.ask === "size" ? `${c.from} ` : ""}{price(detail.price, locale)}</p>
                {detail.options ? (
                  <button type="button" onClick={() => { const d = detail; setDetail(null); setPicker(d); }} className="h-12 bg-saffron px-6 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white">{c.choose}</button>
                ) : (
                  <Stepper qty={order[detail.id] || 0} onAdd={() => dishAdd(detail)} onRemove={() => remove(detail.id)} label={tr(detail.name, locale)} />
                )}
              </div>
            </div>
          </div>
        )}
      </Sheet>

      {/* Options: filling or size */}
      <Sheet open={!!picker} onClose={() => setPicker(null)} label={picker ? tr(picker.name, locale) : ""}>
        {picker?.options && (
          <div className="p-6 md:p-8">
            <p className="eyebrow mb-2">{picker.options.ask === "size" ? c.size : c.filling}</p>
            <h3 className="pe-10 font-display text-2xl leading-tight">{tr(picker.name, locale)}</h3>
            <button type="button" onClick={() => setPicker(null)} className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center text-ink" aria-label={c.close}><X className="h-5 w-5" /></button>
            <ul className="mt-6">
              {picker.options.list.map((o) => {
                const key = `${picker.id}~${o.key}`;
                return (
                  <li key={o.key} className="flex items-center justify-between gap-4 border-b border-line py-4">
                    <span className="text-lg capitalize">{tr(o.label, locale)}{o.price ? <span className="ms-3 font-display text-ink-soft">{price(o.price, locale)}</span> : null}</span>
                    <Stepper compact qty={order[key] || 0} onAdd={() => add(key)} onRemove={() => remove(key)} label={`${tr(picker.name, locale)}, ${tr(o.label, locale)}`} />
                  </li>
                );
              })}
            </ul>
            <button type="button" onClick={() => setPicker(null)} className="mt-8 h-14 w-full bg-saffron text-[0.78rem] font-medium uppercase tracking-[0.2em] text-white">{c.done}</button>
          </div>
        )}
      </Sheet>

      {/* Order list */}
      <Sheet open={cart} onClose={() => setCart(false)} label={c.mine}>
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-3xl">{c.mine}</h3>
            <button type="button" onClick={() => setCart(false)} className="flex h-11 w-11 items-center justify-center" aria-label={c.close}><X className="h-5 w-5" /></button>
          </div>
          {table && <p className="mt-1 text-ink-soft">{table}</p>}
          {lines.length === 0 ? (
            <p className="py-10 text-ink-soft">{c.empty}</p>
          ) : (
            <ul className="mt-6">
              {lines.map(({ key, n, it }) => (
                <li key={key} className="grid grid-cols-[4rem_1fr_auto] items-center gap-4 border-b border-line py-4">
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">{it.photo && <Image src={it.photo} alt="" fill sizes="64px" className="object-cover" />}</div>
                  <div className="min-w-0">
                    <p className="font-medium leading-snug">{it.name}</p>
                    <p className="text-sm text-ink-soft">{it.opt ? `${it.opt} · ` : ""}{price(it.price * n, locale)}</p>
                  </div>
                  <Stepper compact qty={n} onAdd={() => add(key)} onRemove={() => remove(key)} label={it.name} />
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex items-center justify-between font-display text-2xl"><span>{c.total}</span><span>{price(total, locale)}</span></div>
          <p className="mt-3 text-sm text-ink-soft">{c.note}</p>
          <div className="mt-8 grid gap-3">
            <button type="button" disabled={!lines.length} onClick={() => { setCart(false); setWaiter(true); }} className="h-14 bg-saffron text-[0.78rem] font-medium uppercase tracking-[0.2em] text-white disabled:opacity-40">{c.show}</button>
            <button type="button" onClick={() => setOrder({})} className="h-12 border border-ink/20 text-[0.72rem] uppercase tracking-[0.2em] text-ink-soft">{c.clear}</button>
          </div>
        </div>
      </Sheet>

      {/* Big list for the waiter, with the Spanish names so the team reads it at a glance */}
      <Sheet open={waiter} onClose={() => setWaiter(false)} label={c.show} full>
        <div className="p-6 md:p-10">
          <p className="eyebrow">Azafrán Pérsico</p>
          <h3 className="mt-2 font-display text-4xl">{c.mine}</h3>
          {table && <p className="mt-2 font-display text-2xl text-ink-soft">{table}</p>}
          <ul className="mt-8">
            {lines.map(({ key, n, it }) => (
              <li key={key} className="flex items-start justify-between gap-4 border-b border-line py-4">
                <div className="min-w-0">
                  <p className="text-xl font-semibold leading-snug">{it.es}{it.optEs ? ` · ${it.optEs}` : ""}</p>
                  {locale !== "es" && <p className="mt-0.5 text-ink-soft">{it.name}{it.opt ? ` · ${it.opt}` : ""}</p>}
                </div>
                <span className="font-display text-3xl tabular-nums">×{n}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between font-display text-2xl"><span>{c.total}</span><span>{price(total, locale)}</span></div>
          <button type="button" onClick={() => setWaiter(false)} className="mt-10 h-14 w-full border border-ink text-[0.78rem] font-medium uppercase tracking-[0.2em]">{c.back}</button>
        </div>
      </Sheet>
    </>
  );
}

