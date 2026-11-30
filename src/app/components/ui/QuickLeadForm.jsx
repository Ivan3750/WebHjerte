"use client";

import { useState } from "react";
import useFormToken from "./useFormToken";
import { leadSourceLabel, pushLeadEvent } from "../../lib/leadSource";

const MAX_COMMENT = 500;

export default function QuickLeadForm() {
  const loadToken = useFormToken();
  const [form, setForm] = useState({ name: "", email: "", url: "", comment: "", website: "" });
  const [status, setStatus] = useState("idle");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const token = await loadToken();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          name: form.name,
          email: form.email,
          website: form.website,
          pakke: "Quick lead",
          kilde: leadSourceLabel(),
          message: [form.comment.trim(), form.url && `Nuværende hjemmeside: ${form.url}`].filter(Boolean).join("\n\n"),
        }),
      });

      if (res.ok) {
        pushLeadEvent("quick_lead_success");
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-8 gap-3">
        <div className="w-10 h-10 rounded-full bg-[#1a2a30] border border-[#0a5a7a] flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 9l3.5 3.5 6.5-7" stroke="#00a8e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-[15px] font-medium text-white">Tak for din besked!</p>
        <p className="text-[14px] text-[#b4bdbd]">Jeg skriver til dig inden for 24 timer.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocus={loadToken} className="flex flex-col gap-3" aria-live="polite">
      <p className="text-[15px] font-semibold text-white mb-1">Få et gratis tilbud</p>

      <input
        name="name"
        type="text"
        autoComplete="name"
        aria-label="Dit navn"
        required
        placeholder="Dit navn"
        value={form.name}
        onChange={set("name")}
        className="w-full bg-white text-[13px] text-[#5a5a5a] placeholder:text-[#8a8f8f] border border-[#e8e8e8] rounded-xl px-4 py-3 outline-none transition-colors"
      />
      <input
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        aria-label="Din e-mail"
        required
        placeholder="Din e-mail"
        value={form.email}
        onChange={set("email")}
        className="w-full bg-white text-[13px] text-[#5a5a5a] placeholder:text-[#8a8f8f] border border-[#e8e8e8] rounded-xl px-4 py-3 outline-none transition-colors"
      />
      <input
        name="url"
        type="url"
        aria-label="Din nuværende hjemmeside"
        placeholder="Din hjemmeside (valgfrit)"
        value={form.url}
        onChange={set("url")}
        className="w-full bg-white text-[13px] text-[#5a5a5a] placeholder:text-[#8a8f8f] border border-[#e8e8e8] rounded-xl px-4 py-3 outline-none transition-colors"
      />

      <div className="relative">
        <textarea
          name="comment"
          rows={4}
          maxLength={MAX_COMMENT}
          aria-label="Kommentar"
          aria-describedby="quick-lead-count"
          placeholder="Fortæl kort, hvad du har brug for (valgfrit)"
          value={form.comment}
          onChange={set("comment")}
          className="w-full resize-none bg-white text-[15px] text-[#5a5a5a] placeholder:text-[#8a8f8f] border border-[#e8e8e8] rounded-xl px-4 pt-3 pb-7 outline-none transition-colors leading-[1.6]"
        />
        <span
          id="quick-lead-count"
          aria-live="polite"
          className={`absolute right-3 bottom-2.5 text-[11px] tabular-nums ${
            form.comment.length >= MAX_COMMENT ? "text-[#e0678a]" : "text-[#9aa0a0]"
          }`}
        >
          {form.comment.length}/{MAX_COMMENT}
        </span>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website}
        onChange={set("website")}
        className="hidden"
      />

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full"
      >
        {status === "loading" ? "Sender..." : "Få gratis tilbud"}
      </button>

      {status === "error" && (
        <p className="text-[12px] text-red-400 text-center">
          Noget gik galt. Prøv igen eller skriv til hej@webhjerte.dk
        </p>
      )}

      <p className="text-[12px] text-[#8a9696] text-center mt-1">
        Ingen spam. Ingen binding.{" "}
        <span className="text-[#00a8e8]">Svar inden for 24 timer.</span>
      </p>
    </form>
  );
}
