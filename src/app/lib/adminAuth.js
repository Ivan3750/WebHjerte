// Login til /admin: én adgangskode (ADMIN_PASSWORD) og en signeret, HttpOnly-cookie i 7 dage.
import { createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "wh_admin";
export const MAX_AGE = 7 * 24 * 60 * 60;

const password = () => process.env.ADMIN_PASSWORD || "";
export const isConfigured = () => password().length >= 10;

const sign = (value) => createHmac("sha256", password()).update(`admin:${value}`).digest("hex");
const same = (a, b) => {
  const x = createHmac("sha256", "cmp").update(String(a)).digest();
  const y = createHmac("sha256", "cmp").update(String(b)).digest();
  return timingSafeEqual(x, y);
};

export const checkPassword = (given) => isConfigured() && same(given, password());

export const createSession = () => {
  const expires = Date.now() + MAX_AGE * 1000;
  return `${expires}.${sign(expires)}`;
};

export function isValidSession(value) {
  if (!isConfigured() || !value) return false;
  const [expires, signature] = value.split(".");
  return Number(expires) > Date.now() && same(signature, sign(expires));
}

export const isAdmin = (req) => isValidSession(req.cookies.get(COOKIE)?.value);
