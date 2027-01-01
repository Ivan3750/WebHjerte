import BlogList from "./_components/BlogList";
import { getPosts, formatDate } from "../../lib/posts";
import { readingMinutes } from "../../lib/markdown";
import { breadcrumbLd, SITE_URL } from "../../lib/seo";

export const metadata = {
  title: "Blog – guides om hjemmesider, SEO og AI-synlighed | WebHjerte",
  description:
    "Guides om hjemmesider, priser, lokal SEO og synlighed i AI-søgning, skrevet af WebHjerte i Horsens. Praktiske råd til små virksomheder.",
  alternates: { canonical: "https://www.webhjerte.dk/blog" },
};

export default function BlogPage() {
  const posts = getPosts().map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.h1,
    desc: p.intro,
    category: p.category,
    cover: p.cover,
    date: formatDate(p.updated || p.published),
    minutes: p.readMinutes || readingMinutes(p.body),
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#page`,
        url: `${SITE_URL}/blog`,
        name: "Blog – guides om hjemmesider, SEO og AI-synlighed",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "da-DK",
        hasPart: posts.map((p) => ({ "@type": "Article", headline: p.title, url: `${SITE_URL}${p.href}` })),
      },
      { "@type": "BreadcrumbList", itemListElement: breadcrumbLd([{ name: "Forside", path: "/" }, { name: "Blog", path: "/blog" }]).itemListElement },
    ],
  };

  return (
    <div className="bg-[#fbfaf9] text-[#1c1e1e]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-[820px] mx-auto px-5 sm:px-6 pt-10 sm:pt-16 pb-20">
        <h1 className="font-semibold tracking-tight text-[clamp(30px,4.6vw,48px)] mb-3">Blog</h1>
        <p className="readable text-[18px] leading-[1.65] text-[#4a4f50] mb-9 max-w-[56ch]">
          Guides om hjemmesider, SEO og AI-synlighed til dig, der driver en lille virksomhed.
        </p>
        <BlogList posts={posts} />
      </div>
    </div>
  );
}
