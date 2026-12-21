"use client";

import React, { useState, useTransition } from "react";
import { Mail, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";

type Step = "email" | "sent";

export function LoginForm({
  next,
  initialError,
}: {
  next: string;
  initialError?: boolean;
}) {
  const [step, setStep] = useState<Step>("email");
  const [emailInput, setEmailInput] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(
    initialError
      ? "Link masuk sudah kedaluwarsa atau tidak valid. Silakan kirim ulang."
      : null
  );
  const [pending, startTransition] = useTransition();

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = emailInput.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Alamat email tidak valid. Contoh: nama@email.com");
      return;
    }
    startTransition(async () => {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
      const { error } = await supabase.auth.signInWithOtp({
        email: cleaned,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: redirectTo,
        },
      });
      if (error) {
        setError("Email masuk belum bisa dikirim. Coba lagi sebentar lagi.");
        return;
      }
      setEmail(cleaned);
      setStep("sent");
    });
  };

  const verifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code.trim(),
        type: "email",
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
      {step === "email" ? (
        <form onSubmit={sendEmail} noValidate>
          <h1 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Masuk ke Portal Klien
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Masukkan alamat email yang Anda daftarkan saat kontrak. Kami kirim
            link dan kode masuk tanpa kata sandi ke email Anda.
          </p>

          <label
            htmlFor="email"
            className="mt-6 block text-sm font-semibold text-[#1B3B2B]"
          >
            Alamat Email
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="nama@email.com"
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
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-sm font-bold text-[#F8F6F0] transition-colors hover:bg-[#11261C] disabled:opacity-60"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {pending ? "Mengirim…" : "Kirim Link Masuk ke Email"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} noValidate>
          <button
            type="button"
            onClick={() => {
              setStep("email");
              setCode("");
              setError(null);
            }}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A3525] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti email
          </button>
          <h1 className="font-serif text-2xl font-semibold text-[#1B3B2B]">
            Cek kotak masuk Anda
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Kami mengirim email ke <strong>{email}</strong>. Klik link masuk di
            email tersebut, atau masukkan kode OTP jika tersedia.
          </p>

          <label
            htmlFor="code"
            className="mt-6 block text-xs font-semibold tracking-wide text-[#4A3525] uppercase"
          >
            Kode OTP (opsional jika sudah klik link)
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
            className="mt-2 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-[#1F2937] focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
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
            {pending ? "Memeriksa…" : "Masuk dengan Kode"}
          </button>
        </form>
      )}
    </div>
  );
}
