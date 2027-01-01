"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Liggende "Få et gratis tilbud"-knap på mobil (alle sider undtagen kontaktsiden).
// Skriftlig kontakt først: formularen giver svar i skrift, og henvendelsen kan måles.
export default function StickyContactButton() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (!visible || pathname === "/kontakt") return null;

  return (
    <Link
      href="/kontakt?kilde=sticky"
      className="btn-primary btn-sm fixed bottom-5 right-5 z-[998] md:hidden shadow-lg shadow-black/30"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M2 3.5h12v8H8.5L5 14v-2.5H2v-8z"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Få et gratis tilbud
    </Link>
  );
}
