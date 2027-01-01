"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useFormToken from "./useFormToken";
import { leadSourceLabel, pushLeadEvent } from "../../lib/leadSource";

const KEY = "wh_promo";
const PAUSE_MS = 14 * 24 * 60 * 60 * 1000;
const CONSENT =
  "Ja tak, send mig rabatten og lejlighedsvise tips og tilbud fra WebHjerte på e-mail. Jeg kan altid framelde mig.";

// Gemmer, hvornår banneret tidligst må vises igen
const hideFor = (ms) => {
  try {
    localStorage.setItem(KEY, String(Date.now() + ms));
  } catch {}
};

const isHidden = () => {
  try {
    return Number(localStorage.getItem(KEY) || 0) > Date.now();
  } catch {
    return false;
  }
};

// Rabatbanner nederst på blogartikler. Vises, når læseren er ca. halvvejs.
export default function BlogDiscountBanner() {
  const pathname = usePathname();
  const loadToken = useFormToken();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle");
  const [expanded, setExpanded] = useState(false);
  const isArticle = pathname?.startsWith("/blog/");

  useEffect(() => {
    setOpen(false);
    setStatus("idle");
    if (!isArticle || isHidden()) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0 || window.scrollY / scrollable < 0.45) return;
      window.removeEventListener("scroll", onScroll);
      setOpen(true);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "blog_discount_view", article: pathname });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, isArticle]);

  if (!open) return null;

  const close = () => {
    if (status !== "success") hideFor(PAUSE_MS);
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const token = await loadToken();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          email,
          website,
          pakke: "Blog: 500 kr rabat",
          kilde: leadSourceLabel(),
          message: `Artikel: ${pathname}\nSamtykke til e-mail: ja ("${CONSENT}")`,
        }),
      });
      if (!res.ok) return setStatus("error");
      pushLeadEvent("blog_discount_success", { article: pathname });
      hideFor(365 * 24 * 60 * 60 * 1000);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <aside
      aria-label="Rabat på ny hjemmeside"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[999] max-h-[75vh] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-[#1c1e1e] text-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-3 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-12">
        <div className="pr-10 lg:pr-0">
          <p className="text-[16px] sm:text-[20px] font-semibold tracking-tight">500 kr rabat på din nye hjemmeside</p>
          {!expanded && status !== "success" && (
            <button type="button" onClick={() => setExpanded(true)} className="sm:hidden mt-1 text-[14px] underline underline-offset-4">
              Få rabatten
            </button>
          )}
          {status !== "success" && (
            <p className={`${expanded ? "" : "hidden sm:block "}text-[14px] text-[#b4bdbd] mt-1`}>
              Skriv din e-mail, så reserverer jeg rabatten til dig i 30 dage. Gælder Basis og større pakker.
            </p>
          )}
        </div>

        {status === "success" ? (
          <p className="text-[15px] flex-1 lg:pr-12">Tak! Jeg skriver til dig inden for 24 timer.</p>
        ) : (
          <form onSubmit={handleSubmit} onFocus={loadToken} className={`flex-1 flex-col gap-2 lg:pr-12 ${expanded ? "flex" : "hidden sm:flex"}`}>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                autoComplete="email"
                aria-label="Din e-mail"
                placeholder="Din e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 min-w-0 bg-white text-[16px] text-[#1c1e1e] placeholder:text-[#8a8f8f] rounded-full px-5 py-2.5"
              />
              <button type="submit" disabled={status === "loading"} className="btn-primary btn-sm">
                {status === "loading" ? "Sender..." : "Få rabatten"}
              </button>
            </div>
            <label className="flex gap-2 text-[12px] leading-[1.5] text-[#b4bdbd]">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 shrink-0 accent-[#00a8e8]"
              />
              <span>
                {CONSENT}{" "}
                <Link href="/privacy" className="underline">
                  Privatlivspolitik
                </Link>
              </span>
            </label>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
            />
            {status === "error" && (
              <p className="text-[12px] text-red-400">Noget gik galt. Prøv igen eller skriv til hej@webhjerte.dk</p>
            )}
          </form>
        )}

        <button
          type="button"
          onClick={close}
          aria-label="Luk"
          className="absolute top-3 right-4 w-10 h-10 text-[24px] leading-none text-[#b4bdbd] hover:text-white"
        >
          ×
        </button>
      </div>
    </aside>
  );
}
