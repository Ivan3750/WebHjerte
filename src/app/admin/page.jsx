import { cookies } from "next/headers";
import { COOKIE, isValidSession } from "../lib/adminAuth";
import AdminApp from "./AdminApp";
import Login from "./Login";

export const metadata = { title: "Admin | WebHjerte", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = (await cookies()).get(COOKIE)?.value;
  return <div className="readable min-h-screen bg-[#f6f5f3] text-[#1c1e1e]">{isValidSession(session) ? <AdminApp /> : <Login />}</div>;
}
