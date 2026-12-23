"use client";

import { useState } from "react";
import { track } from "@vercel/analytics/react";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { useLocale } from "./locale-provider";
import { bookingTimes, reservationSchema, type ErrorCode } from "@/lib/reservation";
import { fill } from "@/lib/i18n/config";
import { extra } from "@/lib/i18n/extra";
import { site } from "@/lib/site";
import { sendConversion } from "@/lib/ads";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string[]>>;

const selectClass =
  "flex h-14 w-full appearance-none border-0 border-b border-ink/25 bg-transparent bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%23372A28%22 stroke-width=%221.5%22 fill=%22none%22/></svg>')] bg-[length:12px_8px] bg-[right_4px_center] bg-no-repeat px-0 text-base text-ink focus-visible:border-saffron-deep focus-visible:outline-none aria-[invalid=true]:border-pomegranate rtl:bg-[left_4px_center]";

export function ReservationForm() {
  const { locale, t } = useLocale();
  const f = t.form;
  const b = extra(locale).book;
  const [waUrl, setWaUrl] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const min = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), locale };
    const parsed = reservationSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }
    setErrors({});
    // The booking goes out as a ready-written WhatsApp message. Opened right away, inside the click,
    // so phones don't block it. The server copy is a backup (it can also email it once Resend is set up).
    const r = parsed.data;
    const day = new Date(`${r.date}T12:00:00`).toLocaleDateString(locale === "fa" ? "fa-u-ca-gregory" : locale, { weekday: "long", day: "numeric", month: "long" });
    const text = [
      fill(b.msg, { name: r.name, people: r.people > 12 ? f.moreThan : String(r.people), date: day, time: r.time, phone: r.phone }),
      r.notes ? fill(b.notes, { notes: r.notes }) : "",
    ].filter(Boolean).join("\n");
    const url = `${site.phone.whatsapp}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    window.open(url, "_blank", "noopener");
    track("Booking form sent", { people: String(r.people) });
    sendConversion("booking"); // only the label, never the guest's details
    setStatus("sent");
    requestAnimationFrame(() => document.getElementById("booking-sent")?.scrollIntoView({ behavior: "smooth", block: "center" }));
    fetch("/api/reservations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), keepalive: true }).catch(() => {});
  }

  // Shows the first problem with a field, in the visitor's language.
  const err = (k: string) => {
    const code = errors[k]?.[0] as ErrorCode | undefined;
    return code ? f.errors[code] ?? f.errors[k as ErrorCode] : undefined;
  };
  const field = (k: string) => ({ "aria-invalid": !!err(k), "aria-describedby": err(k) ? `${k}-error` : undefined });

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div id="booking-sent" key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10" role="status">
          <p className="eyebrow mb-4">{b.sentEyebrow}</p>
          <p className="font-display text-display-md text-ink">{b.sentTitle}</p>
          <p className="mt-4 max-w-md text-lg text-ink-soft">{fill(b.sentText, { phone: site.phone.display })}</p>
          <a href={waUrl} data-conversion="off" target="_blank" rel="noopener noreferrer" className="ulink mt-6 text-[1.05rem]">{b.retry}</a>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2" exit={{ opacity: 0, y: -10 }}>
          <div className="sm:col-span-2">
            <Label htmlFor="name">{f.name}</Label>
            <Input id="name" name="name" autoComplete="name" placeholder={f.namePlaceholder} {...field("name")} />
            <FieldError id="name-error" text={err("name")} />
          </div>
          <div>
            <Label htmlFor="people">{f.people}</Label>
            <select id="people" name="people" defaultValue="2" className={selectClass} {...field("people")}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? f.person : f.persons}</option>)}
              <option value="13">{f.moreThan}</option>
            </select>
            <FieldError id="people-error" text={err("people")} />
          </div>
          <div>
            <Label htmlFor="phone">{f.phone}</Label>
            <Input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+34 ..." className="rtl:text-right" {...field("phone")} />
            <FieldError id="phone-error" text={err("phone")} />
          </div>
          <div>
            <Label htmlFor="date">{f.date}</Label>
            <Input id="date" name="date" type="date" min={min} {...field("date")} />
            <FieldError id="date-error" text={err("date")} />
          </div>
          <div>
            <Label htmlFor="time">{f.time}</Label>
            <select id="time" name="time" defaultValue="" className={selectClass} {...field("time")}>
              <option value="" disabled>{f.chooseTime}</option>
              {bookingTimes.map((time) => <option key={time}>{time}</option>)}
            </select>
            <FieldError id="time-error" text={err("time")} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="notes">{f.notes}</Label>
            <Textarea id="notes" name="notes" placeholder={f.notesPlaceholder} />
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
            <button type="submit" className="cta cta-main self-start text-[1.2rem]">{b.submit}</button>
            <p className={cn("text-sm", status === "failed" ? "text-pomegranate" : "text-ink-soft")} role={status === "failed" ? "alert" : undefined}>
              {status === "failed" ? fill(f.failed, { phone: site.phone.display }) : b.formNote}
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? <p id={id} className="mt-2 text-sm text-pomegranate">{text}</p> : null;
}
