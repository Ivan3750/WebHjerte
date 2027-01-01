import { notFound } from "next/navigation";
import ArticleView from "../../../components/blog/ArticleView";
import { getPost, getPosts } from "../../../lib/posts";
import { pageMetadata } from "../../../data/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  return post ? pageMetadata(post, `/blog/${post.slug}`, "article") : {};
}

export default async function ArticleRoute({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  // Links til kladder og slettede artikler vises ikke
  const live = new Set(getPosts().map((p) => `/blog/${p.slug}`));
  const picked = (post.related || []).filter((r) => !r.href.startsWith("/blog/") || live.has(r.href));
  const fill = getPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .map((p) => ({ href: `/blog/${p.slug}`, title: p.h1 }));
  const related = [...picked, ...fill].filter((r, i, all) => all.findIndex((x) => x.href === r.href) === i).slice(0, 3);
  return <ArticleView post={post} related={related} />;
}
