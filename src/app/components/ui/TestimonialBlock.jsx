import Link from "next/link";
import { testimonials } from "../../data/testimonials";
import { FadeUp } from "../home/fx/Reveal";
import TrustpilotBadge, { Star } from "./TrustpilotBadge";

/** Kundecitater fra data/testimonials.js. Vises på Om mig; forsiden viser det første. */
export default function TestimonialBlock() {
  if (!testimonials.length) return null;
  return (
    <section className="scene bg-[#eceeee] border-t border-[#eeecec]" aria-label="Hvad kunder siger">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24">
        <FadeUp as="h2" className="text-[#1c1e1e] font-semibold tracking-tight leading-[1.15] text-[clamp(24px,2.6vw,34px)] mb-10">
          Det siger kunderne
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <FadeUp as="figure" key={t.name + t.text.slice(0, 12)} className="rounded-3xl bg-[#1c1e1e] p-6 sm:p-8">
              {t.stars ? (
                <span className="flex gap-[3px] mb-4" role="img" aria-label={`${t.stars} ud af 5 stjerner på ${t.source}`}>
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} fill={i < t.stars ? 1 : 0} />)}
                </span>
              ) : (
                <span className="text-[#00a8e8] text-5xl leading-none font-serif block mb-1" aria-hidden>&ldquo;</span>
              )}
              <blockquote className="text-[15px] sm:text-[16px] text-white/90 leading-relaxed">{t.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[12px] text-[#8a9696]">
                <span className="w-8 h-8 rounded-full bg-[#00a8e8]/20 text-[#00a8e8] flex items-center justify-center text-[12px] font-semibold">{t.name[0]}</span>
                <span className="text-white/90 font-medium">{t.name}</span>
                {t.source && (
                  <a href={t.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-[#b4bdbd] hover:text-white underline underline-offset-4">
                    Se på {t.source}
                  </a>
                )}
              </figcaption>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
          <TrustpilotBadge />
          <Link href="/anmeld" className="text-[16px] font-medium text-[#007aab] hover:text-[#00a8e8] underline underline-offset-4">
            Har du fået en hjemmeside af mig? Skriv en anmeldelse
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
