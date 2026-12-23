// Google Ads measurement, behind cookie consent.
// Nothing from Google loads until the visitor presses "Accept". Reject = nothing loads at all.
// We only measure ad conversions: no remarketing (ad_personalization stays denied) and no Google Analytics.

export const ADS = {
  container: "GTM-MB5SS8ZG",
  adsId: "AW-17888595443",
  // "gtm": the Tag Manager container Google gave us. "gtag": fallback, the plain Google Ads tag. Never both.
  mode: "gtm" as "gtm" | "gtag",
  conversions: {
    whatsapp: "AW-17888595443/enPLCLLI49IdEPOb-dFC",
    phone: "AW-17888595443/jO5LCLXI49IdEPOb-dFC",
    directions: "AW-17888595443/mkfWCLjI49IdEPOb-dFC",
    booking: "AW-17888595443/ZVUgCLvI49IdEPOb-dFC",
  },
} as const;

export type Conversion = keyof typeof ADS.conversions;
export type Choice = "granted" | "denied";

const KEY = "azafran-consent-v1";
const MAX_AGE = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const CONSENT_EVENT = "azafran:consent";
export const OPEN_SETTINGS_EVENT = "azafran:cookie-settings";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

// The saved choice, or null when there is none (or it is older than 12 months).
export function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number };
    if ((v !== "granted" && v !== "denied") || !t || Date.now() - t > MAX_AGE) return null;
    return v;
  } catch {
    return null;
  }
}

let current: Choice | null = null;
let loaded = false;

export function saveChoice(v: Choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {}
  applyChoice(v);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}

export function applyChoice(v: Choice) {
  current = v;
  if (v === "granted") loadGoogle();
  else if (loaded) withdraw();
}

// Loads the Google tag once, with consent set before it arrives.
function loadGoogle() {
  if (loaded) {
    window.gtag?.("consent", "update", { ad_storage: "granted", ad_user_data: "granted" });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // gtag must push the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  const gtag = window.gtag;
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
  gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted" });
  gtag("js", new Date());
  const s = document.createElement("script");
  s.async = true;
  if (ADS.mode === "gtm") {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    s.src = `https://www.googletagmanager.com/gtm.js?id=${ADS.container}`;
  } else {
    gtag("config", ADS.adsId);
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ADS.adsId}`;
  }
  document.head.appendChild(s);
}

// Consent withdrawn: tell Google, delete its first-party cookies, stop sending events.
function withdraw() {
  window.gtag?.("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
  const host = location.hostname;
  const parts = host.split(".");
  const domains = ["", host, `.${host}`];
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join(".")}`);
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_gcl")).forEach((name) => {
    domains.forEach((d) => { document.cookie = `${name}=; path=/; max-age=0${d ? `; domain=${d}` : ""}`; });
  });
}

// Sends one Google Ads conversion. Only the label: never names, phones or notes.
export function sendConversion(kind: Conversion) {
  if (current !== "granted" || !window.gtag) return;
  window.gtag("event", "conversion", { send_to: ADS.conversions[kind] });
}
