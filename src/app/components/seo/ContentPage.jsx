import Link from "next/link";
import PageHero, { PrimaryLink, GhostLink } from "../ui/PageHero";
import ScrollProgress from "../ui/ScrollProgress";
import { FadeUp, RevealLines } from "../home/fx/Reveal";
import SectionBody, { slugify, autoVisual } from "./ContentBlocks";
import { ReadMore } from "./RelatedCards";
import { SITE_URL, breadcrumbLd } from "../../lib/seo";
import SectionHead from "../ui/SectionHead";
import PriceStrip from "../ui/PriceStrip";
import NichePackage from "../ui/NichePackage";
import GuaranteesBlock from "../home/GuaranteesBlock";
import CasesCarousel from "../home/CasesCarousel";
import ProcessBlock from "../home/ProcessBlock";
import { VARIANTS } from "../variants/registry";
import ThemedHero from "../variants/ThemedHero";
import { cleanSection, visibleLinks } from "../../data/hidden";
import { faqsWithoutPrices } from "../../lib/prices";
import { FaqSplit } from "../landing/shared";
import FormToLead from "../ui/FormToLead";
import ServiceLayout from "./ServiceLayout";
import SupportTariffsBlock from "../../(pages)/services/_components/SupportTariffsBlock";
import { offer as OFFER, promise as PROMISE } from "../../data/content/offer";
import { photos as PHOTOS } from "../../data/photos";

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });

const defaultFacts = [
  { num: "48 timer", label: "Til første designudkast" },
  { num: "0 kr", label: "Hvis designet ikke passer" },
  { num: "24 timer", label: "Svar på din henvendelse" },
];

/**
 * Fælles skabelon til indholdssider (tjenester, lokale sider, brancher, FAQ) og blogartikler.
 *
 * To layouts:
 *  - "service": skrevet til kunden først. Efter hero kommer pris, garantier, cases og proces,
 *    og den lange tekst ligger nederst som "Godt at vide" med sammenklappelige afsnit.
 *    Al tekst er stadig i HTML'en, så Google kan læse den.
 *  - "page" (fx FAQ): kun guide-delen, uden nummerering.
 *  - "article": roligt læselayout med indholdsfortegnelse, der følger med, og læsefremgang.
 * Sektioner kan bruge: paragraphs, stats, quote, callout, bullets, compare, after, steps, cards, table, subs, cta.
 */
export default function ContentPage({
  path,
  type = "service", // "service" | "article" | "page"
  name,
  serviceType,
  eyebrow,
  h1,
  intro,
  summary,
  summaryLabel = "Kort svar",
  sections: sectionsProp = [],
  faqs: faqsProp = [],
  related: relatedProp = [],
  breadcrumbs = [],
  published,
  updated,
  facts = defaultFacts,
  withForm = true,
  nichePackage,
  description,
  extra,
  afterSummary,
  readMinutes,
  city,
  variant,
  formTitle,
  omit = [], // blokke der ikke skal vises: "price" | "guarantees" | "cases" | "process" | "guide" | "readmore"
}) {
  const skip = new Set(omit);
  // Links til skjulte sider fjernes, men teksten bevares
  const sections = sectionsProp.map(cleanSection);
  // Tjenestesider (undtagen vedligeholdelse) viser ingen kronebeløb – heller ikke i FAQ
  const faqs = type === "service" && path !== "/hosting-og-vedligeholdelse" ? faqsWithoutPrices(faqsProp) : faqsProp;
  const related = visibleLinks(relatedProp);
  const v = VARIANTS[variant] || VARIANTS[path?.slice(1)];
  const url = `${SITE_URL}${path}`;
  const trail = [{ name: "Forside", path: "/" }, ...breadcrumbs.map((b) => ({ name: b.label, path: b.href })), { name, path }];

  const graph = [
    {
      "@type": type === "article" ? "Article" : "WebPage",
      "@id": `${url}#page`,
      url,
      name,
      headline: type === "article" ? h1 : undefined,
      description: description || intro,
      inLanguage: "da-DK",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      author: type === "article" ? { "@id": `${SITE_URL}/#ivan` } : undefined,
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: type === "article" ? url : undefined,
      // Billede (kræves til artikel-resultater) og "kort svar" markeret til oplæsning og AI-citater
      image: `${SITE_URL}/opengraph-image`,
      primaryImageOfPage: type === "article" ? undefined : { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image` },
      isAccessibleForFree: true,
      timeRequired: type === "article" && readMinutes ? `PT${readMinutes}M` : undefined,
      speakable: summary ? { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] } : undefined,
      datePublished: published,
      dateModified: updated || published,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbLd(trail).itemListElement,
    },
  ];

  if (type === "service") {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: serviceType || name,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Horsens" },
        { "@type": "City", name: "Vejle" },
        { "@type": "City", name: "Skanderborg" },
      ],
      offers: {
        "@type": "Offer",
        priceCurrency: "DKK",
        price: "2500",
        priceSpecification: { "@type": "PriceSpecification", price: "2500", priceCurrency: "DKK", valueAddedTaxIncluded: true },
        description: "Priser starter fra 2.500 kr (inkl. moms) for en landingside",
      },
    });
  }

  // FAQ vises nu på siden igen, så den må også stå i de strukturerede data
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph.filter(Boolean) };

  const isArticle = type === "article";
  const isService = type === "service";

  // Ydelsessider: enkel opbygning med fotos og "Det får du" (se ServiceLayout)
  if (isService) {
    const slug = path?.slice(1);
    return (
      <ServiceLayout
        jsonLd={jsonLd}
        h1={h1}
        intro={intro}
        summary={summary}
        sections={sections}
        faqs={faqs}
        related={related}
        offer={OFFER[slug]}
        promise={PROMISE}
        photos={PHOTOS[slug]}
        formTitle={formTitle}
        // Priser kun på /services, /ai-seo og her
        allowPrices={slug === "hosting-og-vedligeholdelse"}
        extra={slug === "hosting-og-vedligeholdelse" ? <SupportTariffsBlock /> : null}
      />
    );
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {isArticle && <ScrollProgress />}
      {v?.hero ? (
        <ThemedHero theme={v.hero.theme} layout={v.hero.layout} visual={v.hero.visual} eyebrow={eyebrow} h1={h1} lead={intro} facts={v.facts || facts} />
      ) : (
        <PageHero
          eyebrow={eyebrow}
          titleLines={[h1]}
          lead={intro}
          size="md"
          meta={heroMeta}
          facts={type === "service" ? facts : null}
          actions={
            <>
              <PrimaryLink href="/kontakt">Få et gratis tilbud</PrimaryLink>
              <GhostLink href={isArticle ? "/blog" : "/portefolje"}>{isArticle ? "Flere guides" : "Se eksempler"}</GhostLink>
            </>
          }
          aside={aside}
        />
      )}

      <>
          {v ? v.blocks({ nichePackage }) : isService && (
            <>
              {!skip.has("price") && <PriceStrip />}
              {!skip.has("guarantees") && <GuaranteesBlock />}
              {nichePackage && <NichePackage className="bg-[#f7f6f6]" trade={nichePackage} />}
              {!skip.has("cases") && <CasesCarousel />}
              {!skip.has("process") && <ProcessBlock />}
            </>
          )}
          {afterSummary}
          {!isService && !skip.has("guide") && <GuideSection sections={sections} visuals={visuals} collapse={false} open={v ? v.open : 2} />}
        </>
      {extra}
      {faqs.length > 0 && (
        <FaqSplit
          title={isArticle ? ["Ofte stillede", "spørgsmål"] : ["Det, kunder spørger om", "før de går i gang"]}
          lead={isArticle ? null : "Korte, ærlige svar. Mangler du et svar, så skriv – jeg svarer inden for 24 timer."}
          faqs={faqs}
        />
      )}
      <ReadMore items={skip.has("readmore") ? [] : related} eyebrow="Læs videre" lines={isArticle ? ["Flere guides,", "der kan hjælpe dig"] : ["Næste skridt", "for dig"]} />
      {isService && withForm !== false && (
        <FormToLead
          titleLine={formTitle || "Klar til en hjemmeside, der giver kunder?"}
          description="Skriv kort, hvad du har brug for. Du får en fast pris og et første designudkast inden for 48 timer – passer det ikke, betaler du 0 kr."
        />
      )}
    </>
  );
}

const Chevron = () => (
  <span aria-hidden className="w-9 h-9 rounded-full border border-[#dcdada] flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180">
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="#1c1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/**
 * "Godt at vide": den lange tekst til dem, der vil læse mere – uden nummerering og indholdsfortegnelse.
 * På tjenestesider er de første to afsnit åbne og resten sammenklappet (<details>), men stadig i HTML'en.
 */
function GuideSection({ sections, visuals, collapse, open: openCount = 2 }) {
  const h2Class = "text-[#1c1e1e] font-semibold tracking-tight leading-[1.2] text-[clamp(20px,2.4vw,28px)] [overflow-wrap:break-word]";
  return (
    <section className="scene bg-[#f7f6f6]">
      <div className="readable max-w-[820px] mx-auto px-5 sm:px-10 pt-16 sm:pt-24 pb-20 sm:pb-28">
        {collapse && (
          <SectionHead
            eyebrow="Godt at vide"
            lines={["Vil du vide mere,", "før du beslutter dig?"]}
            lead="Her er det vigtigste samlet – åbn de emner, der er relevante for dig."
            className="mb-10 sm:mb-14"
          />
        )}
        <div className="flex flex-col gap-4">
          {sections.map((section, idx) => {
            const id = section.id || (section.h2 ? slugify(section.h2) : undefined);
            const open = !collapse || !section.h2 || idx < openCount;
            if (open) {
              return (
                <article key={section.h2 || section.paragraphs?.[0]} id={id} className="scroll-mt-28 rounded-3xl bg-white border border-[#e8e6e6] p-6 sm:p-9">
                  {section.h2 && <h2 className={`${h2Class} mb-6`}>{section.h2}</h2>}
                  <SectionBody section={section} idx={idx} visual={visuals[idx]} />
                </article>
              );
            }
            return (
              <details key={section.h2} id={id} className="group scroll-mt-28 rounded-3xl bg-white border border-[#e8e6e6] open:border-[#cfe9f5] transition-colors">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 p-6 sm:px-9 sm:py-7">
                  <h2 className={`${h2Class} min-w-0`}>{section.h2}</h2>
                  <Chevron />
                </summary>
                <div className="px-6 sm:px-9 pb-7 sm:pb-9">
                  <SectionBody section={section} idx={idx} visual={visuals[idx]} />
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
