import Image from "next/image";

/**
 * Kort svar øverst i en guide: kun hovedsætningen er synlig, så artiklen begynder med det samme.
 * Resten ligger i <details> (stadig i HTML'en), og "hooks" sender læseren videre ned i teksten.
 */
export default function QuickAnswer({ summary, label = "Kort svar", hooks = [] }) {
  // Del ved sætningsslut efterfulgt af stort bogstav, så "ca. 5.000" og "2.500 kr" holdes samlet
  const [lead, ...rest] = summary.split(/(?<=[.!?])\s+(?=[A-ZÆØÅ])/);

  return (
    <aside aria-label={label} className="rounded-3xl bg-white border border-[#cfe9f5] p-5 sm:p-7">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-8 h-8 rounded-full bg-[#1c1e1e] flex items-center justify-center shrink-0">
          <Image src="/W.png" alt="" width={18} height={18} />
        </span>
        <p className="text-[14px] font-semibold text-[#1c1e1e]">{label}</p>
      </div>

      <div data-speakable>
        <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#1c1e1e]">{lead}</p>
        {rest.length > 0 && (
          <details className="group mt-2">
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer w-fit py-1 text-[14px] text-[#007aab] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a8e8]">
              <span className="group-open:hidden">Vis resten af svaret</span>
              <span className="hidden group-open:inline">Skjul</span>
            </summary>
            <p className="mt-2 text-[15px] leading-[1.75] text-[#3f4446]">{rest.join(" ")}</p>
          </details>
        )}
      </div>

      {hooks.length > 0 && (
        <div className="mt-4 pt-4 border-t border-[#e8e6e6]">
          <p className="text-[13px] text-[#6a6a6a] mb-2.5">Det korte svar siger ikke alt. Læs om:</p>
          <ul className="flex flex-wrap gap-2">
            {hooks.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`} className="inline-block rounded-full border border-[#dcdada] px-4 py-2 text-[13px] leading-snug text-[#1c1e1e] hover:border-[#00a8e8] hover:text-[#007aab]">
                  {h.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
