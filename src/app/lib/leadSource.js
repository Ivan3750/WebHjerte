import { blogLabel, trackBlogLead } from "./blogAnalytics";

// Hvor kom henvendelsen fra? Første besøg gemmes i browseren (localStorage), så kanalen kan aflæses,
// også når formularen sendes fra en anden side end den, man landede på. Ingen persondata – kun kanal og landingsside.
const KEY = "wh_source";

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
};

/** Kaldes ved sidevisning: gemmer kun første kontakt (første kilde vinder). */
export function captureLeadSource() {
  try {
    if (read()) return;
    const q = new URLSearchParams(location.search);
    let ref = "";
    try {
      ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    } catch {}
    if (ref === "webhjerte.dk") ref = "";
    const utm = q.get("utm_source") || q.get("kilde") || "";
    const medium = q.get("utm_medium") || "";
    const campaign = q.get("utm_campaign") || "";
    const source = utm || ref || "direkte";
    localStorage.setItem(
      KEY,
      JSON.stringify({ source, medium, campaign, landing: location.pathname, at: new Date().toISOString().slice(0, 10) }),
    );
  } catch {}
}

/** Kort tekst til lead-beskeden, fx "meta / paid / sommer · landede på /gratis-seo-tjek-horsens". */
export function leadSourceLabel() {
  const s = read();
  const channel = s ? [s.source, s.medium, s.campaign].filter(Boolean).join(" / ") : "";
  const landing = s?.landing ? `landede på ${s.landing}` : "";
  return [channel, landing, blogLabel()].filter(Boolean).join(" · ");
}

/** Skubber en målehændelse til GTM (bruges også som Meta-Lead via GTM) – med kanal og pakke. */
export function pushLeadEvent(event, extra = {}) {
  try {
    trackBlogLead(event);
    window.dataLayer = window.dataLayer || [];
    const s = read();
    window.dataLayer.push({ event, lead_source: s?.source || "ukendt", lead_medium: s?.medium || "", lead_landing: s?.landing || "", ...extra });
    // Fælles hændelse for alle formularer, så ét GTM-udløser dækker alle leads
    window.dataLayer.push({ event: "generate_lead", lead_form: event, lead_source: s?.source || "ukendt", ...extra });
  } catch {}
}
