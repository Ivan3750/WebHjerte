"use client";

import { useState } from "react";

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (res.ok) return location.reload();
    setError((await res.json().catch(() => ({}))).error || "Kunne ikke logge ind");
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto px-5 pt-24">
      <h1 className="text-[24px] font-semibold mb-6">WebHjerte admin</h1>
      <label className="block text-[14px] font-medium mb-1" htmlFor="pw">
        Adgangskode
      </label>
      <input
        id="pw"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded-lg border border-[#d6d2ce] bg-white px-4 py-3 text-[16px] mb-4"
      />
      {error && <p role="alert" className="text-[14px] text-red-700 mb-3">{error}</p>}
      <button type="submit" className="btn-primary w-full justify-center">
        Log ind
      </button>
    </form>
  );
}
