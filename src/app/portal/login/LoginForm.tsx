"use client";

import React, { useState, useTransition } from "react";
import { KeyRound, Mail, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { resolveLoginEmail } from "@/lib/auth-identifier";

type Mode = "password" | "magic_link";
type EmailStep = "email" | "sent";

export function LoginForm({
  next,
  initialError,
}: {
  next: string;
  initialError?: boolean;
}) {
  const [mode, setMode] = useState<Mode>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [emailStep, setEmailStep] = useState<EmailStep>("email");
  const [emailInput, setEmailInput] = useState("");
  const [sentEmail, setSentEmail] = useState("");
  const [code, setCode] = useState("");

  const [error, setError] = useState<string | null>(
    initialError
      ? "Link masuk sudah kedaluwarsa atau tidak valid. Silakan kirim ulang."
      : null
  );
  const [pending, startTransition] = useTransition();

  const signInWithPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const resolvedEmail = resolveLoginEmail(identifier);
    if (!resolvedEmail) {
      setError("Masukkan username (mis. client1) atau alamat email yang valid.");
      return;
    }
    if (!password) {
      setError("Kata sandi wajib diisi.");
      return;
    }

    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password,
      });
      if (error) {
        setError("Username/email atau kata sandi salah.");
        return;
      }

      let destination = next;
      if (next === "/portal") {
        const { data: staffRow } = await supabase
          .from("staff")
          .select("id")
          .maybeSingle();
        if (staffRow) destination = "/admin";
      }
      window.location.assign(destination);
    });
  };

  const sendMagicLink = (e: React.FormEvent) => {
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
      setSentEmail(cleaned);
      setEmailStep("sent");
    });
  };

  const verifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        email: sentEmail,
        token: code.trim(),
        type: "email",
      });
      if (error) {
        setError("Kode salah atau sudah kedaluwarsa.");
        return;
      }
      window.location.assign(next);
    });
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-[#1C1510]/15 bg-white p-6 shadow-sm sm:p-8">
      <div
        role="tablist"
        aria-label="Metode masuk"
        className="mb-6 grid grid-cols-2 rounded-xl bg-[#FAF7F2] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "password"}
          onClick={() => {
            setMode("password");
            setError(null);
          }}
          className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
            mode === "password"
              ? "bg-[#1C1510] text-[#FAF7F2] shadow-xs"
              : "text-[#4B5563] hover:text-[#1C1510]"
          }`}
        >
          Username &amp; Sandi
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "magic_link"}
          onClick={() => {
            setMode("magic_link");
            setError(null);
          }}
          className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
            mode === "magic_link"
              ? "bg-[#1C1510] text-[#FAF7F2] shadow-xs"
              : "text-[#4B5563] hover:text-[#1C1510]"
          }`}
        >
          Link Email
        </button>
      </div>

      {mode === "password" ? (
        <form onSubmit={signInWithPassword} noValidate>
          <h1 className="font-serif text-2xl font-semibold text-[#1C1510]">
            Masuk ke Portal SiTopiRimba
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Gunakan username dan kata sandi akun klien atau tim lapangan.
          </p>

          <label
            htmlFor="identifier"
            className="mt-6 block text-sm font-semibold text-[#1C1510]"
          >
            Username atau Email
          </label>
          <input
            id="identifier"
            type="text"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="client1 atau pekerja1"
            className="mt-2 block w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-4 py-3 text-base text-[#1F2937] focus:border-[#1C1510] focus:bg-white focus:ring-2 focus:ring-[#1C1510]/15 focus:outline-none"
          />

          <label
            htmlFor="password"
            className="mt-4 block text-sm font-semibold text-[#1C1510]"
          >
            Kata Sandi
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-2 block w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-4 py-3 text-base text-[#1F2937] focus:border-[#1C1510] focus:bg-white focus:ring-2 focus:ring-[#1C1510]/15 focus:outline-none"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-[#9A3412]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1510] px-6 py-3.5 text-sm font-bold text-[#FAF7F2] transition-colors hover:bg-[#120D0A] disabled:opacity-60"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            {pending ? "Memeriksa…" : "Masuk"}
          </button>
        </form>
      ) : emailStep === "email" ? (
        <form onSubmit={sendMagicLink} noValidate>
          <h1 className="font-serif text-2xl font-semibold text-[#1C1510]">
            Masuk dengan Link Email
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Masukkan alamat email yang terdaftar saat kontrak. Kami kirim link
            masuk tanpa kata sandi ke email Anda.
          </p>

          <label
            htmlFor="email"
            className="mt-6 block text-sm font-semibold text-[#1C1510]"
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
            className="mt-2 block w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-4 py-3 text-base text-[#1F2937] focus:border-[#1C1510] focus:bg-white focus:ring-2 focus:ring-[#1C1510]/15 focus:outline-none"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-[#9A3412]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1510] px-6 py-3.5 text-sm font-bold text-[#FAF7F2] transition-colors hover:bg-[#120D0A] disabled:opacity-60"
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
              setEmailStep("email");
              setCode("");
              setError(null);
            }}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E6B3B] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti email
          </button>
          <h1 className="font-serif text-2xl font-semibold text-[#1C1510]">
            Cek kotak masuk Anda
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Kami mengirim email ke <strong>{sentEmail}</strong>. Klik link masuk
            di email tersebut, atau masukkan kode OTP jika tersedia.
          </p>

          <label
            htmlFor="code"
            className="mt-6 block text-xs font-semibold tracking-wide text-[#9E6B3B] uppercase"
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
            className="mt-2 block w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] text-[#1F2937] focus:border-[#1C1510] focus:bg-white focus:ring-2 focus:ring-[#1C1510]/15 focus:outline-none"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-[#9A3412]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending || code.length < 6}
            className="mt-6 w-full rounded-full bg-[#1C1510] px-6 py-3.5 text-sm font-bold text-[#FAF7F2] transition-colors hover:bg-[#120D0A] disabled:opacity-60"
          >
            {pending ? "Memeriksa…" : "Masuk dengan Kode"}
          </button>
        </form>
      )}
    </div>
  );
}
