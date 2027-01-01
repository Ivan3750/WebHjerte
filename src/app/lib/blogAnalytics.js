// Måling af, hvordan bloggen læses, og om læsere bliver til kunder. Alt kræver statistik-samtykke i Cookiebot.
// GA4-hændelser: blog_view, blog_progress, blog_exit, blog_click og blog_lead.
const KEY = "wh_blog"; // de seneste læste artikler: [{ a: slug, r: 0|1 }]

export const canTrack = () =>
  typeof window !== "undefined" && !window.__WH_OWNER && Boolean(window.Cookiebot?.consent?.statistics);

export function track(name, params) {
  if (canTrack()) window.gtag?.("event", name, params);
}

const history = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

/** Husker, at artiklen er åbnet (read = læst færdig). Nyeste sidst, højst 5. */
export function rememberArticle(article, read = false) {
  if (!canTrack()) return;
  try {
    const old = history();
    const before = old.find((x) => x.a === article);
    const next = [...old.filter((x) => x.a !== article), { a: article, r: read || before?.r ? 1 : 0 }].slice(-5);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
}

export const forgetArticles = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {}
};

/** Kort tekst til lead-beskeden i Telegram, fx "læste blog: webstrategi (læst), seo-tjekliste". */
export function blogLabel() {
  if (!canTrack()) return "";
  const list = history()
    .slice(-2)
    .map((x) => `${x.a}${x.r ? " (læst)" : ""}`);
  return list.length ? `læste blog: ${list.join(", ")}` : "";
}

/** Kaldes, når en formular er sendt: tæller leads, der har været forbi bloggen. */
export function trackBlogLead(form) {
  const list = history();
  if (!list.length) return;
  track("blog_lead", {
    lead_form: form,
    article: list[list.length - 1].a,
    first_article: list[0].a,
    articles_count: list.length,
  });
}
