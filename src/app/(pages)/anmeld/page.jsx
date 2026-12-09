import PageHero from "../../components/ui/PageHero";
import { FadeUp } from "../../components/home/fx/Reveal";
import { reviewLinks, hasGoogleReview } from "../../data/reviews";

// Kort side til kunder: ét link at sende i en mail, SMS eller på en faktura.
// Ikke i sitemap og ikke indekseret – den er til kunder, ikke til søgemaskiner.
export const metadata = {
  title: "Anmeld WebHjerte | WebHjerte",
  description: "Har du fået en hjemmeside af WebHjerte? Fortæl gerne, hvordan det gik – det tager et minut.",
  alternates: { canonical: "https://www.webhjerte.dk/anmeld" },
  robots: { index: false, follow: false },
};

const linkClass =
  "group flex flex-col justify-between gap-8 rounded-3xl border border-[#e8e6e6] bg-white p-6 sm:p-8 transition-colors hover:border-[#00a8e8]";

export default function AnmeldPage() {
  return (
    <>
      <PageHero
        titleLines={["Tak, fordi du vil", "dele din oplevelse"]}
        lead="En ærlig anmeldelse hjælper andre små virksomheder med at vælge – og hjælper mig med at se, hvad der virker, og hvad jeg skal gøre bedre. Det tager et minut."
      />

      <section className="scene bg-[#f7f6f6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-start">
          <div className={`grid grid-cols-1 ${hasGoogleReview ? "md:grid-cols-2" : ""} gap-5`}>
            {hasGoogleReview && (
              <FadeUp>
                <a href={reviewLinks.googleReviewUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <span>
                    <span className="block text-[22px] font-semibold tracking-tight text-[#1c1e1e]">Skriv på Google</span>
                    <span className="block mt-3 text-[17px] leading-[1.7] text-[#4a4a4a]">
                      Dukker op, når andre i Horsens søger efter mig. Du skal bruge en Google-konto.
                    </span>
                  </span>
                  <span className="text-[16px] font-medium text-[#007aab] group-hover:text-[#00a8e8]">Åbn Google-anmeldelse</span>
                </a>
              </FadeUp>
            )}
            <FadeUp delay={0.05}>
              <a href={reviewLinks.trustpilotWriteUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <span>
                  <span className="block text-[22px] font-semibold tracking-tight text-[#1c1e1e]">Skriv på Trustpilot</span>
                  <span className="block mt-3 text-[17px] leading-[1.7] text-[#4a4a4a]">
                    Uafhængig anmeldelsesside, hvor alle kan læse din anmeldelse. Du skal oprette en gratis profil.
                  </span>
                </span>
                <span className="text-[16px] font-medium text-[#007aab] group-hover:text-[#00a8e8]">Åbn Trustpilot</span>
              </a>
            </FadeUp>
          </div>

          <FadeUp className="lg:sticky lg:top-28">
            <h2 className="text-[#1c1e1e] font-semibold tracking-tight leading-[1.15] text-[clamp(22px,2.2vw,28px)] mb-5">
              Hvad kan du skrive om?
            </h2>
            <p className="text-[17px] leading-[1.75] text-[#4a4a4a] max-w-[52ch]">
              Hvad du ville have hjælp til, hvordan samarbejdet føltes, og hvad du fik ud af den nye hjemmeside. Skriv gerne konkret, og skriv også, hvis noget kunne have været bedre. Du vælger selv, hvad du deler, og du behøver kun skrive på ét sted.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
