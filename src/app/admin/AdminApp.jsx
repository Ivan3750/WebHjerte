"use client";

import { useCallback, useEffect, useState } from "react";
import { renderMarkdown, slugify } from "../lib/markdown";

const today = () => new Date().toISOString().slice(0, 10);
const empty = () => ({
  slug: "", title: "", h1: "", name: "", description: "", keywords: [], category: "Guides", intro: "", summary: "",
  cover: "", draft: true, published: today(), updated: today(), readMinutes: 0, body: "", faqs: [], related: [],
});

const field = "w-full rounded-lg border border-[#d6d2ce] bg-white px-3 py-2.5 text-[15px]";
const button = "rounded-lg border border-[#d6d2ce] bg-white px-3.5 py-2 text-[14px] font-medium hover:border-[#1c1e1e]";
const primary = "rounded-lg bg-[#1c1e1e] text-white px-5 py-2.5 text-[14px] font-medium disabled:opacity-50";

// FAQ redigeres som tekst: spørgsmål på første linje, svaret under, tom linje imellem
const faqToText = (faqs) => faqs.map((f) => `${f.q}\n${f.a}`).join("\n\n");
const textToFaq = (text) =>
  text
    .split(/\n\s*\n/)
    .map((block) => {
      const [q, ...a] = block.trim().split("\n");
      return { q: q?.trim(), a: a.join(" ").trim() };
    })
    .filter((f) => f.q);

function Label({ title, hint, children }) {
  return (
    <label className="block mb-4">
      <span className="block text-[13px] font-semibold mb-1">
        {title} {hint && <span className="font-normal text-[#7a7f80]">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

async function api(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) location.reload();
  if (!res.ok) throw new Error(data.error || "Noget gik galt");
  return data;
}
const json = (method, body) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export default function AdminApp() {
  const [list, setList] = useState(null);
  const [info, setInfo] = useState({});
  const [post, setPost] = useState(null); // den artikel, der redigeres
  const [faqText, setFaqText] = useState("");
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api("/api/admin/posts");
      setList(data.posts);
      setInfo(data);
    } catch (e) {
      setNote(e.message);
      setList([]);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const open = (p, isNew = false) => {
    setPost({ ...p, isNew });
    setFaqText(faqToText(p.faqs || []));
    setDirty(false);
    setPreview(false);
    setNote("");
    window.scrollTo(0, 0);
  };
  const back = () => {
    if (dirty && !window.confirm("Du har ændringer, der ikke er gemt. Forlad alligevel?")) return;
    setPost(null);
    setDirty(false);
    setNote("");
  };
  const set = (key, value) => {
    setPost((p) => ({ ...p, [key]: value }));
    setDirty(true);
  };

  const save = async (draft) => {
    setBusy(true);
    setNote("");
    try {
      const { sha, isNew, ...rest } = post;
      const data = await api("/api/admin/posts", json("PUT", { post: { ...rest, draft, faqs: textToFaq(faqText), updated: today() }, sha, isNew }));
      setPost({ ...data.post, isNew: false });
      setDirty(false);
      setNote(draft ? "Gemt som kladde." : "Gemt. Siden er opdateret på webhjerte.dk om 1–3 minutter.");
      load();
    } catch (e) {
      setNote(e.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Slet "${post.h1}"? Siden forsvinder fra sitet, og adressen giver 404.`)) return;
    setBusy(true);
    try {
      await api("/api/admin/posts", json("DELETE", { slug: post.slug, sha: post.sha }));
      setPost(null);
      setDirty(false);
      setNote("Artiklen er slettet.");
      load();
    } catch (e) {
      setNote(e.message);
    } finally {
      setBusy(false);
    }
  };

  const upload = async (file, then) => {
    if (!file) return;
    setBusy(true);
    setNote("Uploader …");
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await api("/api/admin/upload", { method: "POST", body: form });
      then(data.path);
      setNote("Billedet er uploadet. Det vises på sitet efter næste opdatering.");
    } catch (e) {
      setNote(e.message);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    location.reload();
  };

  if (!list) return <p className="p-10">Henter artikler …</p>;

  if (!post) {
    const rows = list.filter((p) => p.h1.toLowerCase().includes(search.toLowerCase()));
    return (
      <div className="max-w-4xl mx-auto px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h1 className="text-[24px] font-semibold">Blog ({list.length})</h1>
          <div className="flex gap-2">
            <button type="button" className={primary} onClick={() => open(empty(), true)}>
              Ny artikel
            </button>
            <button type="button" className={button} onClick={logout}>
              Log ud
            </button>
          </div>
        </div>
        {info.canWrite === false && <p className="mb-4 rounded-lg bg-amber-100 p-3 text-[14px]">GITHUB_TOKEN mangler: du kan læse, men ikke gemme.</p>}
        {note && <p role="status" className="mb-4 text-[14px]">{note}</p>}
        <input aria-label="Søg" placeholder="Søg i overskrifter" value={search} onChange={(e) => setSearch(e.target.value)} className={`${field} mb-4`} />
        <ul className="rounded-xl border border-[#e2dfdb] bg-white divide-y divide-[#eeebe8]">
          {rows.map((p) => (
            <li key={p.slug}>
              <button type="button" onClick={() => open(p)} className="w-full text-left px-4 py-3.5 hover:bg-[#faf9f7]">
                <span className="block text-[16px] font-medium">{p.h1}</span>
                <span className="block text-[13px] text-[#7a7f80]">
                  {p.draft ? <strong className="text-amber-700">Kladde</strong> : "Udgivet"} · {p.category} · opdateret {p.updated}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-[#7a7f80]">Gemmes i {info.store}</p>
      </div>
    );
  }

  const insert = (snippet) => set("body", `${post.body}${post.body ? "\n\n" : ""}${snippet}`);

  return (
    <div className="max-w-4xl mx-auto px-5 py-6 pb-28">
      <div className="flex items-center justify-between gap-3 mb-6">
        <button type="button" className={button} onClick={back}>
          ← Alle artikler
        </button>
        {!post.isNew && !post.draft && (
          <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="text-[14px] underline">
            Se på sitet
          </a>
        )}
      </div>

      <Label title="Overskrift">
        <input
          className={`${field} !text-[19px] font-semibold`}
          value={post.h1}
          onChange={(e) => {
            const value = e.target.value;
            if (post.isNew && post.slug === slugify(post.h1)) set("slug", slugify(value));
            set("h1", value);
          }}
        />
      </Label>
      <Label title="Adresse" hint={post.isNew ? "webhjerte.dk/blog/…" : "kan ikke ændres, så Google-links ikke går i stykker"}>
        <input className={field} value={post.slug} disabled={!post.isNew} onChange={(e) => set("slug", e.target.value)} />
      </Label>
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Label title="Kategori">
          <input className={field} list="categories" value={post.category} onChange={(e) => set("category", e.target.value)} />
          <datalist id="categories">
            {[...new Set(list.map((p) => p.category))].map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Label>
        <Label title="Udgivelsesdato">
          <input type="date" className={field} value={post.published} onChange={(e) => set("published", e.target.value)} />
        </Label>
      </div>
      <Label title="Indledning" hint="vises under overskriften og på blogoversigten">
        <textarea className={field} rows={3} value={post.intro} onChange={(e) => set("intro", e.target.value)} />
      </Label>
      <Label title="Kort svar" hint="valgfrit – pointen på 2–3 sætninger">
        <textarea className={field} rows={3} value={post.summary} onChange={(e) => set("summary", e.target.value)} />
      </Label>

      <div className="mb-4">
        <span className="block text-[13px] font-semibold mb-1">Forsidebillede</span>
        {post.cover && <p className="text-[13px] mb-1">{post.cover}</p>}
        <div className="flex flex-wrap gap-2 items-center">
          <input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload forsidebillede" onChange={(e) => upload(e.target.files[0], (p) => set("cover", p))} className="text-[14px]" />
          {post.cover && (
            <button type="button" className={button} onClick={() => set("cover", "")}>
              Fjern
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-[13px] font-semibold mr-2">Tekst</span>
        {!preview && (
          <>
            <button type="button" className={button} onClick={() => insert("## Overskrift")}>Overskrift</button>
            <button type="button" className={button} onClick={() => insert("- punkt\n- punkt")}>Liste</button>
            <button type="button" className={button} onClick={() => insert("[linktekst](/kontakt)")}>Link</button>
            <button type="button" className={button} onClick={() => insert("| Kolonne | Kolonne |\n| --- | --- |\n| tekst | tekst |")}>Tabel</button>
            <label className={`${button} cursor-pointer`}>
              Billede
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files[0], (p) => insert(`![Beskriv billedet](${p})`))} />
            </label>
          </>
        )}
        <button type="button" className={`${button} ml-auto`} aria-pressed={preview} onClick={() => setPreview(!preview)}>
          {preview ? "Rediger" : "Forhåndsvis"}
        </button>
      </div>
      {preview ? (
        <div className="prose-blog rounded-lg border border-[#d6d2ce] bg-white p-6 mb-4" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      ) : (
        <textarea aria-label="Artiklens tekst" className={`${field} mb-4 font-mono !text-[14px] leading-[1.7]`} rows={22} value={post.body} onChange={(e) => set("body", e.target.value)} />
      )}

      <Label title="Spørgsmål og svar" hint="spørgsmål på én linje, svaret under, tom linje imellem">
        <textarea
          className={field}
          rows={6}
          value={faqText}
          onChange={(e) => {
            setFaqText(e.target.value);
            setDirty(true);
          }}
        />
      </Label>

      <details className="mb-6 rounded-lg border border-[#e2dfdb] bg-white p-4">
        <summary className="cursor-pointer text-[14px] font-semibold">Google (SEO)</summary>
        <div className="pt-4">
          <Label title="Titel i Google" hint={`${post.title.length}/60`}>
            <input className={field} value={post.title} onChange={(e) => set("title", e.target.value)} />
          </Label>
          <Label title="Beskrivelse i Google" hint={`${post.description.length}/160`}>
            <textarea className={field} rows={3} value={post.description} onChange={(e) => set("description", e.target.value)} />
          </Label>
        </div>
      </details>

      {!post.isNew && (
        <button type="button" className="text-[14px] text-red-700 underline" onClick={remove} disabled={busy}>
          Slet artiklen
        </button>
      )}

      <div className="fixed inset-x-0 bottom-0 border-t border-[#e2dfdb] bg-white">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-end gap-3">
          <p role="status" className="text-[14px] mr-auto">{note || (dirty ? "Ikke gemt" : "")}</p>
          <button type="button" className={button} disabled={busy} onClick={() => save(true)}>
            {post.draft ? "Gem kladde" : "Gør til kladde"}
          </button>
          <button type="button" className={primary} disabled={busy || info.canWrite === false} onClick={() => save(false)}>
            {post.draft ? "Udgiv" : "Gem ændringer"}
          </button>
        </div>
      </div>
    </div>
  );
}
