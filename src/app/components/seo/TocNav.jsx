/**
 * Indholdsfortegnelse som én foldbar linje, så den ikke tager plads fra artiklen.
 * <details> virker uden JavaScript, og alle links ligger i HTML'en.
 */
export default function TocNav({ items, title = "Indhold i guiden" }) {
  return (
    <details className="group rounded-3xl bg-white border border-[#e8e6e6]">
      <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 px-5 sm:px-8 py-4 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a8e8]">
        <span className="text-[15px] font-semibold text-[#1c1e1e]">
          {title} <span className="font-normal text-[#6a6a6a]">· {items.length} afsnit</span>
        </span>
        <svg aria-hidden width="14" height="14" viewBox="0 0 12 12" fill="none" className="shrink-0 transition-transform duration-300 group-open:rotate-180">
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="#1c1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 px-5 sm:px-8 pb-5">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="block py-2.5 border-t border-[#eeecec] text-[14px] leading-snug text-[#3a3d3d] hover:text-[#007aab]">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
