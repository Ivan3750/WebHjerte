import { NextResponse } from "next/server";
import { isAdmin } from "../../../lib/adminAuth";
import { listPosts, saveFile, deleteFile, storeInfo, canWrite, StoreError } from "../../../lib/postStore";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const fileFor = (slug) => `content/blog/${slug}.json`;

const fail = (error) => {
  if (!(error instanceof StoreError)) console.error("Admin:", error);
  return NextResponse.json({ error: error instanceof StoreError ? error.message : "Serverfejl" }, { status: error.status || 500 });
};
const denied = () => NextResponse.json({ error: "Log ind igen" }, { status: 401 });

const text = (v, max) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");
const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : new Date().toISOString().slice(0, 10));

function toPost(input) {
  const h1 = text(input.h1, 200);
  return {
    slug: text(input.slug, 90),
    title: text(input.title, 200) || `${h1} | WebHjerte`,
    h1,
    name: text(input.name, 200) || h1,
    description: text(input.description, 400),
    keywords: (Array.isArray(input.keywords) ? input.keywords : []).map((k) => text(k, 80)).filter(Boolean),
    category: text(input.category, 40) || "Guides",
    intro: text(input.intro, 600),
    summary: text(input.summary, 1200),
    cover: /^\/blog\/[a-z0-9-]+\.(jpg|png|webp)$/.test(input.cover) ? input.cover : "",
    draft: Boolean(input.draft),
    published: date(input.published),
    updated: date(input.updated),
    readMinutes: Math.max(0, Math.min(60, Number(input.readMinutes) || 0)),
    body: text(input.body, 100000),
    faqs: (Array.isArray(input.faqs) ? input.faqs : []).map((f) => ({ q: text(f.q, 300), a: text(f.a, 2000) })).filter((f) => f.q && f.a),
    related: (Array.isArray(input.related) ? input.related : []).map((r) => ({ href: text(r.href, 200), title: text(r.title, 200) })).filter((r) => r.href.startsWith("/")),
  };
}

export async function GET(req) {
  if (!isAdmin(req)) return denied();
  try {
    const posts = await listPosts();
    posts.sort((a, b) => b.published.localeCompare(a.published));
    return NextResponse.json({ posts, store: storeInfo(), canWrite: canWrite() });
  } catch (error) {
    return fail(error);
  }
}

export async function PUT(req) {
  if (!isAdmin(req)) return denied();
  try {
    const { post: input, sha, isNew } = await req.json();
    const post = toPost(input || {});
    if (!SLUG.test(post.slug)) return NextResponse.json({ error: "Adressen må kun indeholde a-z, 0-9 og bindestreg" }, { status: 400 });
    if (!post.h1 || !post.intro || !post.body) return NextResponse.json({ error: "Overskrift, indledning og tekst skal udfyldes" }, { status: 400 });
    if (isNew && (await listPosts()).some((p) => p.slug === post.slug)) return NextResponse.json({ error: "Adressen bruges allerede" }, { status: 409 });
    const newSha = await saveFile(
      fileFor(post.slug),
      Buffer.from(JSON.stringify(post, null, 2) + "\n"),
      isNew ? "" : sha,
      `Blog: ${isNew ? "ny artikel" : "opdater"} ${post.slug}`,
    );
    return NextResponse.json({ post: { ...post, sha: newSha } });
  } catch (error) {
    return fail(error);
  }
}

export async function DELETE(req) {
  if (!isAdmin(req)) return denied();
  try {
    const { slug, sha } = await req.json();
    if (!SLUG.test(slug || "")) return NextResponse.json({ error: "Ugyldig adresse" }, { status: 400 });
    await deleteFile(fileFor(slug), sha, `Blog: slet ${slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return fail(error);
  }
}
