import Link from "next/link";
import SectionHead from "../../../components/ui/SectionHead";
import { FadeUp } from "../../../components/home/fx/Reveal";
import { packages } from "../../../data/packages";

const Tick = ({ dark }) => (
  <span
    className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 mt-[1px] ${
      dark ? "bg-[#00a8e8]/15" : "bg-[#00a8e8]/10"
    }`}
  >
    <svg width="9" height="9" viewBox="0 0 8 8" fill="none" aria-hidden>
      <path d="M1.5 4l2 2 3-3" stroke="#00a8e8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);


const PackagesBlock = () => {
  return (
    <section className="scene bg-[#e4f0f7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-16 sm:pt-24 pb-10">
        <SectionHead
          eyebrow="Priser"
          lines={["Fast projektpris -", "ingen overraskelser"]}
          lead="Priserne er baseret på omfang — antal sider og funktioner. Alle priser er inkl. moms. Hvilken teknologi vi bygger i (fx WordPress, hvis du selv vil redigere bagefter), afklarer vi ud fra dit behov, se noten nedenfor."
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {packages.map(({ name, price, prefix, popular, cta, href, timing, changes, features }, i) => (
            <FadeUp key={name} delay={i * 0.07} className="h-full">
              <div
                className={`relative h-full rounded-3xl p-6 sm:p-7 flex flex-col gap-6 border transition-transform duration-500 hover:-translate-y-1 ${
                  popular ? "bg-[#1c1e1e] border-white/10 text-white" : "bg-white border-[#e8e6e6]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[26px]">
                    <p className={`text-[15px] font-semibold ${popular ? "text-white" : "text-[#1c1e1e]"}`}>{name}</p>
                    {popular && (
                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#00a8e8] text-white">
                        Mest valgt
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-4">
                    {prefix && <span className={`text-[13px] ${popular ? "text-[#8a9696]" : "text-[#8a8a8a]"}`}>{prefix}</span>}
                    <span className={`text-[clamp(24px,2.6vw,34px)] font-semibold tracking-tight leading-none whitespace-nowrap ${popular ? "text-white" : "text-[#1c1e1e]"}`}>
                      {price}
                    </span>
                    <span className={`text-[13px] ${popular ? "text-[#8a9696]" : "text-[#8a8a8a]"}`}>DKK</span>
                  </div>
                  <p className={`mt-1.5 text-[11px] ${popular ? "text-[#8a9696]" : "text-[#8a8a8a]"}`}>inkl. moms</p>
                  <span className={`mt-4 inline-block text-[11px] px-2.5 py-1 rounded-md ${popular ? "bg-white/10 text-[#b4bdbd]" : "bg-[#f3f2f2] text-[#6a6a6a]"}`}>
                    {timing}
                  </span>
                </div>

                <ul className="flex flex-col gap-3 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Tick dark={popular} />
                      <span className={`text-[13px] leading-snug ${popular ? "text-[#b4bdbd]" : "text-[#5a5a5a]"}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className={`rounded-2xl px-4 py-3 ${popular ? "bg-white/[0.07]" : "bg-[#00a8e8]/[0.08]"}`}>
                  <p className={`flex items-center gap-2 text-[10.5px] uppercase tracking-[0.1em] ${popular ? "text-[#8a9696]" : "text-[#6a6a6a]"}`}>
                    <svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden>
                      <path d="M4 16l1-4L14 3l3 3-9 9-4 1z" stroke="#00a8e8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Ændringer på sitet
                  </p>
                  <p className={`mt-1 text-[13px] font-semibold ${popular ? "text-white" : "text-[#1c1e1e]"}`}>
                    {changes === "Efter aftale" ? changes : `Inkluderet i ${changes}`}
                  </p>
                </div>

                <Link
                  href={href}
                  className={`w-full ${popular ? "btn-primary" : "btn-ghost btn-ghost-light"}`}
                >
                  {cta}
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Én forklaring på de tre tider, så de ikke forveksles */}
        <FadeUp as="ol" className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0">
          {[
            ["Svar", "inden for 24 timer", "Du får et skriftligt svar og en fast pris."],
            ["Første designudkast", "48 timer efter vores samtale", "Passer det ikke, betaler du 0 kr for designet."],
            ["Levering", "efter pakke: 2, 5 eller 10 dage", "Tiden står på hver pakke ovenfor."],
          ].map(([t, v, d], i) => (
            <li key={t} className="rounded-2xl bg-white/70 border border-[#dfe6ea] px-5 py-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#00a8e8]">{i + 1}. {t}</p>
              <p className="mt-1 text-[15px] font-semibold text-[#1c1e1e]">{v}</p>
              <p className="mt-1 text-[13px] text-[#5a5a5a] leading-snug">{d}</p>
            </li>
          ))}
        </FadeUp>

        <FadeUp className="mt-6 rounded-3xl p-6 sm:p-8 bg-white border border-[#dfe6ea] grid grid-cols-1 md:grid-cols-[auto_1fr_1fr] gap-6 md:gap-10 items-start">
          <div className="flex items-center gap-3 md:self-center">
            <span className="w-11 h-11 rounded-2xl bg-[#00a8e8] flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M4 16l1-4L14 3l3 3-9 9-4 1z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-[15px] font-semibold text-[#1c1e1e]">Ændringer på sitet</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#00a8e8] mb-1.5">I supportperioden</p>
            <p className="text-[15px] text-[#5a5a5a] leading-relaxed">
              Mindre rettelser og justeringer af tekster, billeder og indhold er med i prisen, så længe supporten løber.
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#00a8e8] mb-1.5">Bagefter</p>
            <p className="text-[15px] text-[#5a5a5a] leading-relaxed">
              Vedligeholdelsesabonnement fra <strong className="text-[#1c1e1e]">249 til 799 DKK pr. måned</strong> (inkl. moms) til opdateringer, rettelser og mindre ændringer.
            </p>
          </div>
        </FadeUp>

        <FadeUp className="mt-6 rounded-3xl p-6 sm:p-8 bg-white border border-dashed border-[#d8d6d6]">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#00a8e8] mb-5">Hvilken teknologi bygger vi i?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-[13px] font-semibold text-[#1c1e1e] mb-1.5">Standard</p>
              <p className="text-[15px] text-[#6a6a6a] leading-relaxed">
                Skræddersyet kode. Bedst hastighed og sikkerhed. Dette får du, medmindre du vælger andet.
              </p>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#1c1e1e] mb-1.5">Vil du selv redigere siden?</p>
              <p className="text-[15px] text-[#6a6a6a] leading-relaxed">
                Så bygger vi i WordPress i stedet — til samme pris. Skriv det i beskeden.
              </p>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#1c1e1e] mb-1.5">Andet ønske eller i tvivl?</p>
              <p className="text-[15px] text-[#6a6a6a] leading-relaxed">
                Arbejder du med Shopify, Webflow m.fl., eller ved du ikke hvad der passer? Skriv det i beskeden — vi rådgiver gratis.
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default PackagesBlock;
