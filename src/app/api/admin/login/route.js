import { NextResponse } from "next/server";
import { COOKIE, MAX_AGE, checkPassword, createSession, isConfigured } from "../../../lib/adminAuth";

// Højst 5 forsøg pr. IP pr. 15 minutter (pr. server-instans)
const WINDOW_MS = 15 * 60 * 1000;
const hits = new Map();

export async function POST(req) {
  if (!isConfigured()) return NextResponse.json({ error: "ADMIN_PASSWORD er ikke sat (mindst 10 tegn)." }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= 5) return NextResponse.json({ error: "For mange forsøg. Prøv igen om 15 minutter." }, { status: 429 });

  const { password } = await req.json().catch(() => ({}));
  if (!checkPassword(password)) {
    hits.set(ip, [...recent, now]);
    return NextResponse.json({ error: "Forkert adgangskode" }, { status: 401 });
  }
  hits.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, createSession(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production" && Boolean(process.env.VERCEL),
    path: "/",
    maxAge: MAX_AGE,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}
