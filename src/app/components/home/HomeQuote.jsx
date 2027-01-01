import { FadeUp } from "./fx/Reveal";
import { testimonials } from "../../data/testimonials";

// Et verificerbart kundecitat (Trustpilot) lige efter første skærm.
const quote = testimonials.find((t) => t.url);

export default function HomeQuote() {
  if (!quote) return null;
  return (
    <section className="scene bg-[#f7f6f6]">
      <FadeUp as="figure" className="max-w-4xl mx-auto px-5 sm:px-10 py-16 sm:py-20 text-center">
        <blockquote className="text-[clamp(18px,2.2vw,26px)] font-medium leading-[1.5] text-[#1c1e1e]">
          “{quote.text}”
        </blockquote>
        <figcaption className="mt-5 text-[15px] text-[#5f5f5f]">
          {quote.name} ·{" "}
          <a
            href={quote.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#007aab] underline underline-offset-4 hover:text-[#00a8e8]"
          >
            Anmeldelse på {quote.source}
          </a>
        </figcaption>
      </FadeUp>
    </section>
  );
}
