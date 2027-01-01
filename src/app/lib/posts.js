// Blogartiklerne ligger som én JSON-fil pr. artikel i content/blog/. Adminen (/admin) redigerer dem.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content", "blog");

export const getAllPosts = () =>
  readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

/** Kun udgivne artikler (kladder er ikke på sitet). */
export const getPosts = () => getAllPosts().filter((p) => !p.draft);
export const getPost = (slug) => getPosts().find((p) => p.slug === slug);

export const formatDate = (iso) => new Date(iso).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });
