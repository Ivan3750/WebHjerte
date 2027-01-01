import Image from "next/image";

/**
 * "Kort svar" øverst i en guide – sat op som et chatsvar, så man kan få pointen på få sekunder.
 * Teksten er artiklens egen (skrevet af Ivan), kun delt op i sætninger, og den ligger fuldt i HTML'en.
 */
export default function QuickAnswer({ question, summary, label = "Kort svar" }) {
  // Del ved sætningsslut efterfulgt af stort bogstav, så "ca. 5.000" og "2.500 kr" holdes samlet
  const [lead, ...points] = summary.split(/(?<=[.!?])\s+(?=[A-ZÆØÅ])/);

  return (
    <aside aria-label={label} className="rounded-3xl bg-white border border-[#cfe9f5] p-5 sm:p-8">
      {question && (
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#eceeee] px-4 py-3 text-[14px] sm:text-[15px] leading-snug text-[#1c1e1e] mb-6">
          {question}
        </p>
      )}

      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-10 rounded-full bg-[#1c1e1e] flex items-center justify-center shrink-0">
          <Image src="/W.png" alt="" width={22} height={22} />
        </span>
        <p className="leading-tight">
          <span className="block text-[15px] font-semibold text-[#1c1e1e]">{label}</span>
          <span className="block text-[13px] text-[#6a6a6a]">Til dig, der har travlt</span>
        </p>
      </div>

      <div data-speakable>
        <p className="text-[18px] sm:text-[20px] font-medium leading-[1.6] text-[#1c1e1e]">{lead}</p>
        {points.length > 0 && (
          <ul className="mt-5 flex flex-col gap-3 border-t border-[#e8e6e6] pt-5">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#3f4446]">
                <svg aria-hidden width="18" height="18" viewBox="0 0 16 16" fill="none" className="mt-1 shrink-0">
                  <path d="M3 8.5l3.2 3L13 4.5" stroke="#00a8e8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{point} </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
