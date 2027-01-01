"use client";

import { useState } from "react";
import Link from "next/link";

/** Artikeloversigt: den nyeste stort, resten som en rolig liste. Filteret skjuler kun – alle links er i HTML'en. */
export default function BlogList({ posts }) {
  const [category, setCategory] = useState("Alle");
  const categories = ["Alle", ...new Set(posts.map((p) => p.category))];
  const shown = (p) => category === "Alle" || p.category === category;
  const first = posts.find(shown);

  return (
    <>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8" role="group" aria-label="Filtrér efter emne">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-[14px] border transition-colors ${
              c === category ? "bg-[#1c1e1e] border-[#1c1e1e] text-white" : "border-[#dcd8d4] text-[#3a3f40] hover:border-[#1c1e1e]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul>
        {posts.map((p) => {
          const big = p === first;
          return (
            <li key={p.href} hidden={!shown(p)} className="border-b border-[#e6e3e0]">
              <Link href={p.href} className={`group block ${big ? "pb-9 pt-2" : "py-6"}`}>
                {big && p.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover} alt="" className="w-full rounded-2xl mb-5" />
                )}
                <p className="readable text-[14px] text-[#6a6f70] mb-2">
                  {p.category} · {p.date} · {p.minutes} min.
                </p>
                <h2
                  className={`font-semibold tracking-tight leading-[1.25] group-hover:text-[#007aab] ${
                    big ? "text-[clamp(24px,3.4vw,34px)]" : "text-[20px]"
                  }`}
                >
                  {p.title}
                </h2>
                <p className={`readable mt-2 text-[16px] leading-[1.7] text-[#4a4f50] ${big ? "" : "line-clamp-2"}`}>{p.desc}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
