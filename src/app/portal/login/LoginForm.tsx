"use client";

import React, { useState, useTransition } from "react";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { normalizePhone } from "@/lib/phone";

type Step = "phone" | "code";

export function LoginForm({ next }: { next: string }) {
  const [step, setStep] = useState<Step>("phone");
  const [phoneInput, setPhoneInput] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const digits = normalizePhone(phoneInput);
    if (!digits) {
      setError("Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890");
      return;
    }
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        phone: `+${digits}`,
        options: { channel: "whatsapp", shouldCreateUser: true },
      });
      if (error) {
        setError("Kode belum bisa dikirim. Coba lagi sebentar lagi.");
        return;
      }
      setPhone(digits);
      setStep("code");
    });
  };

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        phone: `+${phone}`,
        token: code.trim(),
        type: "sms",
      });
      if (error) {
        setError("Kode salah atau sudah kedaluwarsa.");
        return;
      }
      // Full navigation so Server Components see the new session cookie.
      window.location.assign(next);
    });
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-[#1B3B2B]/15 bg-white p-6 shadow-sm sm:p-8">
      {step === "phone" ? (
        <form onSubmit={sendCode} noValidate>
          <h1 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Masuk ke Portal Klien
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Masukkan nomor WhatsApp yang Anda daftarkan saat kontrak. Kami
            kirim kode masuk lewat WhatsApp.
          </p>

          <label
            htmlFor="phone"
            className="mt-6 block text-sm font-semibold text-[#1B3B2B]"
          >
            Nomor WhatsApp
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="0812 3456 7890"
            className="mt-2 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-base text-[#1F2937] focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-[#9A3412]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B2418] transition-colors hover:bg-[#1EBE5B] disabled:opacity-60"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {pending ? "Mengirim…" : "Kirim Kode via WhatsApp"}
          </button>
        </form>
      ) : (
        <form onSubmit={verify} noValidate>
          <button
            type="button"
            onClick={() => {
              setStep("phone");
              setCode("");
              setError(null);
            }}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A3525] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti nomor
          </button>
          <h1 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Masukkan kode
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Kode dikirim ke WhatsApp <strong>+{phone}</strong>.
          </p>

          <label htmlFor="code" className="sr-only">
            Kode WhatsApp
          </label>
          <input
            id="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={8}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="123456"
            className="mt-6 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-[#1F2937] focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-[#9A3412]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending || code.length < 6}
            className="mt-6 w-full rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-bold text-[#F8F6F0] transition-colors hover:bg-[#11261C] disabled:opacity-60"
          >
            {pending ? "Memeriksa…" : "Masuk"}
          </button>
        </form>
      )}
    </div>
  );
}
