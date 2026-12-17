"use client";

import { useEffect } from "react";
import { Analytics, track } from "@vercel/analytics/react";

// Page views, plus one event for each tap on a WhatsApp or phone link anywhere on the site.
// The events show in Vercel under Analytics > Events (custom events need a Pro plan; page views work on any plan).
export function SiteAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const page = window.location.pathname;
      if (href.includes("wa.me/")) track("WhatsApp click", { page });
      else if (href.startsWith("tel:")) track("Phone click", { page });
      else if (href.includes("google.com/maps") || href.includes("maps.app.goo.gl") || href.includes("share.google")) track("Directions click", { page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return <Analytics />;
}
