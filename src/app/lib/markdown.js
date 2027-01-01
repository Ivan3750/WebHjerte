// Markdown → HTML for blogartikler. Bruges både på siden og i adminens forhåndsvisning.
import { Marked } from "marked";

export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (url = "") => /^(https?:|mailto:|tel:|\/|#)/i.test(url);

const marked = new Marked({ gfm: true });
marked.use({
  renderer: {
    // Rå HTML i en artikel vises som tekst
    html({ text }) {
      return escape(text);
    },
    heading({ tokens, depth, text }) {
      const level = Math.max(2, depth);
      return `<h${level} id="${slugify(text)}">${this.parser.parseInline(tokens)}</h${level}>\n`;
    },
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      return safeUrl(href) ? `<a href="${escape(href)}">${label}</a>` : label;
    },
    image({ href, text }) {
      return safeUrl(href) ? `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy">` : "";
    },
  },
});

export const renderMarkdown = (body = "") => marked.parse(body).replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

/** Overskrifter (##) til indholdsfortegnelsen. */
export const headings = (body = "") =>
  marked
    .lexer(body)
    .filter((t) => t.type === "heading" && t.depth === 2)
    .map((t) => ({ id: slugify(t.text), label: t.text.replace(/[*_`]/g, "") }));

export const readingMinutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).length / 200));
