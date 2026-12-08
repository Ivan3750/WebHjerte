import { trustpilot, trustpilotReady } from "../../data/trustpilot";

const GREEN = "#00b67a";
const EMPTY = "#dcdce6";

export function Star({ fill }) {
  // fill 0–1: hvor stor en del af stjernen er grøn (fx 0.8 for 4,8)
  return (
    <span
      className="relative flex items-center justify-center w-[22px] h-[22px] sm:w-6 sm:h-6"
      style={{ background: `linear-gradient(90deg, ${GREEN} ${fill * 100}%, ${EMPTY} ${fill * 100}%)` }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] sm:w-4 sm:h-4 fill-white">
        <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
      </svg>
    </span>
  );
}

/**
 * Trustpilot-bedømmelse (statisk badge uden tredjepartsscript, så ingen cookies/ekstra requests).
 * Tal og link kommer fra data/trustpilot.js; uden dem vises intet.
 * variant="dark" til mørk baggrund (footer), "light" til lys.
 */
export default function TrustpilotBadge({ variant = "light", className = "" }) {
  if (!trustpilotReady) return null;
  const { url, score, count } = trustpilot;
  const dark = variant === "dark";
  const scoreText = score.toFixed(1).replace(".", ",");
  const countText = `${count} ${count === 1 ? "anmeldelse" : "anmeldelser"}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Trustpilot: ${scoreText} ud af 5 baseret på ${countText}. Åbn profilen`}
      className={`group inline-flex flex-col gap-2 w-fit ${className}`}
    >
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden>
          <path fill={GREEN} d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
        </svg>
        <span className={`text-[17px] font-semibold tracking-tight ${dark ? "text-white" : "text-[#1c1e1e]"}`}>Trustpilot</span>
      </span>
      <span className="flex gap-[3px]">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} fill={Math.max(0, Math.min(1, score - i))} />
        ))}
      </span>
      <span className={`text-[14px] leading-snug ${dark ? "text-[#b4bdbd]" : "text-[#4a4a4a]"} group-hover:underline underline-offset-4`}>
        <strong className={dark ? "text-white" : "text-[#1c1e1e]"}>{scoreText}</strong> ud af 5 · {countText}
      </span>
    </a>
  );
}
