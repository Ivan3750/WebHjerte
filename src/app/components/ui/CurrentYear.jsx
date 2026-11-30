"use client";
import { useEffect, useState } from "react";

// Årstallet i footeren: bygges med 2026, men skifter selv ved nytår i besøgendes browser (ingen ny deploy nødvendig).
export default function CurrentYear({ start = 2026 }) {
  const [year, setYear] = useState(start);
  useEffect(() => setYear(Math.max(start, new Date().getFullYear())), [start]);
  return <>{year > start ? `${start}–${year}` : start}</>;
}
