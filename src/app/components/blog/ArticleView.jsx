import Image from "next/image";
import Link from "next/link";
import Ivan from "../../assets/Ivan.jpg";
import ScrollProgress from "../ui/ScrollProgress";
import { renderMarkdown, headings, readingMinutes } from "../../lib/markdown";
import { formatDate } from "../../lib/posts";
import { SITE_URL, breadcrumbLd } from "../../lib/seo";

export default function ArticleView({ post, related }) {
  const path = `/blog/${post.slug}`;
  const url = `${SITE_URL}${path}`;
  const toc = headings(post.body);
  const minutes = post.readMinutes || readingMinutes(post.body);

  const graph = [
    {
      "@type": "Article",
      "@id": `${url}#page`,
      url,
      name: post.name,
      headline: post.h1,
      description: post.description,
      inLanguage: "da-DK",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@id": `${SITE_URL}/#ivan` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: url,
      image: `${SITE_URL}${post.cover || "/opengraph-image"}`,
      timeRequired: `PT${minutes}M`,
      speakable: post.summary ? { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] } : undefined,
      datePublished: post.published,
      dateModified: post.updated || post.published,
    },
    breadcrumbLd([{ name: "Forside", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.name, path }]),
  ];
  if (post.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  return (
    <div className="bg-[#fbfaf9] text-[#1c1e1e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
      />
      <ScrollProgress />
      <article className="max-w-[720px] mx-auto px-5 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <nav aria-label="Brødkrumme" className="text-[14px] text-[#6a6f70] mb-6">
          <Link href="/blog" className="hover:text-[#007aab]">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span>{post.category}</span>
        </nav>
        <h1 className="font-semibold tracking-tight leading-[1.15] text-[clamp(28px,4.2vw,44px)] [overflow-wrap:break-word] mb-5">{post.h1}</h1>
        <p className="readable text-[18px] sm:text-[20px] leading-[1.65] text-[#4a4f50] mb-7">{post.intro}</p>
        <div className="flex items-center gap-3 pb-8 border-b border-[#e6e3e0]">
          <Image src={Ivan} alt="" width={44} height={44} className="w-11 h-11 rounded-full object-cover object-[50%_24%]" />
          <p className="readable text-[14px] leading-snug text-[#6a6f70]">
            <Link href="/om-mig" className="block text-[#1c1e1e] font-medium hover:text-[#007aab]">
              Ivan Kohan
            </Link>
            {formatDate(post.updated || post.published)} · {minutes} min. læsning
          </p>
        </div>

        <div data-blog-content data-read-minutes={minutes} className="pt-8">
          {post.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.cover} alt="" className="w-full rounded-2xl mb-8" />
          )}
          {post.summary && (
            <div className="border-l-[3px] border-[#00a8e8] pl-5 mb-8">
              <p className="text-[13px] font-semibold text-[#007aab] mb-1">Kort svar</p>
              <p data-speakable className="readable text-[17px] leading-[1.75]">
                {post.summary}
              </p>
            </div>
          )}
          {toc.length > 2 && (
            <details data-blog-toc className="group mb-10 rounded-xl border border-[#e6e3e0] bg-white">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between px-5 py-3.5 text-[15px] font-medium">
                Indhold
                <span aria-hidden className="text-[#8a8f8f] group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <ul className="readable px-5 pb-4 text-[15px] leading-snug">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="block py-1.5 text-[#4a4f50] hover:text-[#007aab]">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <div className="prose-blog" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />

          {post.faqs?.length > 0 && (
            <section className="mt-14">
              <h2 className="font-semibold tracking-tight text-[26px] mb-3">Ofte stillede spørgsmål</h2>
              {post.faqs.map((f) => (
                <details key={f.q} className="group border-b border-[#e6e3e0]">
                  <summary className="readable cursor-pointer list-none [&::-webkit-details-marker]:hidden flex justify-between gap-4 py-4 text-[17px] font-medium">
                    {f.q}
                    <span aria-hidden className="text-[#8a8f8f] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="readable pb-5 text-[16px] leading-[1.75] text-[#4a4f50]">{f.a}</p>
                </details>
              ))}
            </section>
          )}
        </div>

        <aside className="mt-14 rounded-2xl bg-[#1c1e1e] text-white p-7 sm:p-9">
          <p className="text-[22px] font-semibold tracking-tight mb-2">Vil du vide, hvad det koster for dig?</p>
          <p className="readable text-[16px] leading-[1.7] text-[#b4bdbd] mb-6">Skriv kort, hvad du har brug for. Jeg svarer inden for 24 timer med en fast pris.</p>
          <Link href="/kontakt" className="btn-primary">
            Få et gratis tilbud
          </Link>
        </aside>

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-semibold tracking-tight text-[22px] mb-2">Læs også</h2>
            <ul>
              {related.map((r) => (
                <li key={r.href} className="border-b border-[#e6e3e0]">
                  <Link href={r.href} className="readable flex justify-between gap-4 py-4 text-[17px] hover:text-[#007aab]">
                    {r.title}
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
