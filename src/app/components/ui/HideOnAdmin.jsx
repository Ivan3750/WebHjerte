"use client";

import { usePathname } from "next/navigation";

// Adminen vises uden sitets menu, footer og kontaktknap
export default function HideOnAdmin({ children }) {
  return usePathname()?.startsWith("/admin") ? null : children;
}
