"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { canTrack, forgetArticles, rememberArticle, track } from "../../lib/blogAnalytics";

const STEPS = [25, 50, 75, 100];
const IDLE_MS = 60 * 1000; // uden aktivitet i så lang tid tæller tiden ikke

// Hvor på siden lå linket?
const placeOf = (el) => {
  if (el.closest("header")) return "menu";
  if (el.closest("footer")) return "footer";
  if (el.closest('aside[aria-label="Rabat på ny hjemmeside"]')) return "rabatbanner";
  if (el.closest("[data-blog-toc]")) return "indholdsfortegnelse";
  if (el.closest("[data-blog-content]")) return "artikeltekst";
  if (el.closest("main")) return "side"; // top, FAQ og "Flere guides"
  return "andet";
};

const typeOf = (a) => {
  if (a.protocol === "tel:") return "telefon";
  if (a.protocol === "mailto:") return "email";
  if (a.origin !== location.origin) return "ekstern";
  if (a.pathname === "/kontakt") return "kontakt";
  if (a.pathname.startsWith("/services")) return "priser_ydelser";
  if (a.pathname.startsWith("/portefolje")) return "cases";
  if (a.pathname.startsWith("/blog")) return "anden_artikel";
  return "anden_side";
};

export default function BlogAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname?.startsWith("/blog/")) return;
    const article = pathname.slice("/blog/".length);
    let started = false;
    let done = false;
    let seconds = 0;
    let depth = 0;
    let lastActive = Date.now();

    const content = () => document.querySelector("[data-blog-content]");
    const minutes = () => Number(content()?.dataset.readMinutes) || 5;
    // "Læst": mindst 75 % af teksten og mindst 30 % af den anslåede læsetid
    const result = () => {
      if (depth >= 75 && seconds >= minutes() * 18) return "laest";
      if (depth < 25 && seconds < 15) return "vendte_om";
      return "skimmet";
    };

    const measure = () => {
      lastActive = Date.now();
      const el = content();
      if (!started || !el) return;
      const { top, height } = el.getBoundingClientRect();
      const seen = Math.max(0, Math.min(100, Math.round(((window.innerHeight - top) / height) * 100)));
      STEPS.filter((s) => s > depth && s <= seen).forEach((percent) => track("blog_progress", { article, percent }));
      depth = Math.max(depth, seen);
    };

    const start = () => {
      if (!canTrack()) return forgetArticles();
      if (started) return;
      started = true;
      rememberArticle(article);
      track("blog_view", { article });
      measure();
    };

    const finish = () => {
      if (!started || done) return;
      done = true;
      const read_result = result();
      rememberArticle(article, read_result === "laest");
      track("blog_exit", { article, read_result, seconds, percent: depth });
    };

    const tick = setInterval(() => {
      if (started && document.visibilityState === "visible" && Date.now() - lastActive < IDLE_MS) {
        seconds += 1;
        if (result() === "laest") rememberArticle(article, true);
      }
    }, 1000);

    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || !started || a.getAttribute("href").startsWith("#")) return;
      track("blog_click", {
        article,
        click_type: typeOf(a),
        click_place: placeOf(a),
        click_target: a.origin === location.origin ? a.pathname : a.hostname || a.protocol,
        percent: depth,
        seconds,
      });
    };

    const opts = { passive: true };
    const activity = ["pointermove", "keydown", "touchstart"];
    window.addEventListener("scroll", measure, opts);
    activity.forEach((n) => window.addEventListener(n, measure, opts));
    window.addEventListener("pagehide", finish);
    window.addEventListener("CookiebotOnConsentReady", start);
    document.addEventListener("click", onClick, true);
    start();

    return () => {
      finish();
      clearInterval(tick);
      window.removeEventListener("scroll", measure);
      activity.forEach((n) => window.removeEventListener(n, measure));
      window.removeEventListener("pagehide", finish);
      window.removeEventListener("CookiebotOnConsentReady", start);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
