"use client";

import React, { useState, useMemo } from "react";
import {
  MessageCircle,
  Camera,
  Copy,
  Check,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  AREA_OPTIONS,
  MAINTENANCE_OPTIONS,
  QUICK_LOCATIONS,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  type FarmAssessmentData,
} from "@/lib/whatsapp";
import { SectionBeans } from "./CoffeeBeanParallax";
import { Reveal } from "./MotionPrimitives";

export function WhatsAppBuilderSection() {
  const [formData, setFormData] = useState<FarmAssessmentData>({
    location: "",
    area: "0,5 – 1 Ha",
    coffeeInfo: "",
    lastMaintained: "> 1 tahun terbengkalai",
  });

  const [copied, setCopied] = useState(false);

  const previewMessage = useMemo(
    () => buildWhatsAppMessage(formData),
    [formData]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(previewMessage),
    [previewMessage]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="konsultasi"
      className="topo-pattern relative overflow-hidden bg-[#F8F6F0] py-16 sm:py-24"
    >
      {/* Gutter-safe beans keep section header 100% unobstructed */}
      <SectionBeans variant="outer-gutters" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4A3525]" aria-hidden="true" />
            Diagnosa Awal 15 Menit — Gratis
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Siapkan Data Kebun dalam 30 Detik
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Isi 4 info singkat di bawah ini—pesan WhatsApp otomatis tersusun
            rapi sehingga tim kami bisa langsung membaca kondisi awal lahan
            Anda.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left: 4 Clean Tactile Inputs (Zero buggy native selects) */}
            <div className="rounded-[24px] border border-[#1B3B2B]/14 bg-white p-6 shadow-[0_10px_34px_rgba(17,38,28,0.06)] sm:p-8 lg:col-span-7">
              <div className="space-y-7">
                {/* Input 1: Kecamatan / MDPL */}
                <div>
                  <label
                    htmlFor="farm-location"
                    className="block text-sm font-bold text-[#1B3B2B]"
                  >
                    1. Kecamatan / Ketinggian MDPL
                  </label>
                  <input
                    id="farm-location"
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Cisarua / ±1.200 MDPL"
                    className="mt-2.5 block min-h-[48px] w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/65 px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                  />
                  {/* Quick location chips (>= 44px height & >= 8px gap) */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {QUICK_LOCATIONS.map((loc) => {
                      const active = formData.location === loc;
                      return (
                        <button
                          key={loc}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, location: loc }))
                          }
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                            active
                              ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0] shadow-xs"
                              : "border-[#1B3B2B]/18 bg-[#F8F6F0] text-[#4A3525] hover:border-[#1B3B2B]/45 hover:bg-[#EFECE3]"
                          }`}
                        >
                          <MapPin
                            className={`h-3.5 w-3.5 ${active ? "text-[#25D366]" : "text-[#4A3525]"}`}
                            aria-hidden="true"
                          />
                          {loc.split(" / ")[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input 2: Perkiraan Luas Lahan (Accessible 1-tap Radio Pill Grid) */}
                <fieldset>
                  <legend className="block text-sm font-bold text-[#1B3B2B]">
                    2. Perkiraan Luas Lahan
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label="Perkiraan Luas Lahan"
                    className="mt-2.5 grid grid-cols-2 gap-2.5"
                  >
                    {AREA_OPTIONS.map((opt) => {
                      const selected = formData.area === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, area: opt }))
                          }
                          className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                            selected
                              ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0] shadow-sm"
                              : "border-[#1B3B2B]/18 bg-[#F8F6F0]/65 text-[#1F2937] hover:border-[#1B3B2B]/45 hover:bg-[#EFECE3]/70"
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              selected
                                ? "border-[#25D366] bg-[#25D366] text-[#11261C]"
                                : "border-[#1B3B2B]/25 bg-white"
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Input 3: Jenis & Perkiraan Umur Kopi */}
                <div>
                  <label
                    htmlFor="farm-coffee"
                    className="block text-sm font-bold text-[#1B3B2B]"
                  >
                    3. Jenis &amp; Perkiraan Umur Kopi
                  </label>
                  <input
                    id="farm-coffee"
                    type="text"
                    value={formData.coffeeInfo}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        coffeeInfo: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Arabika, ±5 tahun"
                    className="mt-2.5 block min-h-[48px] w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/65 px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                  />
                </div>

                {/* Input 4: Terakhir Dirawat Kapan (Accessible 1-tap Radio Pill Grid) */}
                <fieldset>
                  <legend className="block text-sm font-bold text-[#1B3B2B]">
                    4. Terakhir Dirawat Kapan?
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label="Terakhir Dirawat Kapan"
                    className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  >
                    {MAINTENANCE_OPTIONS.map((opt) => {
                      const selected = formData.lastMaintained === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              lastMaintained: opt,
                            }))
                          }
                          className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                            selected
                              ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0] shadow-sm"
                              : "border-[#1B3B2B]/18 bg-[#F8F6F0]/65 text-[#1F2937] hover:border-[#1B3B2B]/45 hover:bg-[#EFECE3]/70"
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              selected
                                ? "border-[#25D366] bg-[#25D366] text-[#11261C]"
                                : "border-[#1B3B2B]/25 bg-white"
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            {/* Right: Live WhatsApp Preview + 3-Photo Reminder */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="forest-sheen overflow-hidden rounded-[24px] border border-[#1B3B2B]/15 bg-[#11261C] text-[#F8F6F0] shadow-[0_18px_46px_rgba(17,38,28,0.22)]">
                {/* Mock WA header bar */}
                <div className="flex items-center justify-between border-b border-[#F8F6F0]/12 bg-[#1B3B2B]/90 px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                    <span className="text-xs font-bold tracking-wide text-[#F8F6F0]">
                      Pratinjau Pesan WhatsApp
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#F8F6F0]/22 bg-[#11261C]/50 px-3 py-1.5 text-xs font-semibold text-[#EFECE3] transition-colors hover:bg-[#F8F6F0]/12"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#25D366]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Teks</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Message Bubble Preview */}
                <div className="p-5">
                  <div className="rounded-2xl rounded-tr-sm bg-[#E7F8EC] p-4 text-xs leading-relaxed whitespace-pre-line text-[#11261C] shadow-inner sm:text-[13px]">
                    {previewMessage}
                  </div>

                  {/* 3-Photo Reminder Card */}
                  <div className="mt-4 rounded-2xl border border-[#25D366]/30 bg-[#1B3B2B]/80 p-4">
                    <div className="flex items-start gap-2.5">
                      <Camera
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                        aria-hidden="true"
                      />
                      <div className="text-xs leading-relaxed text-[#EFECE3]">
                        <p className="font-semibold text-[#F8F6F0]">
                          Jangan lupa lampirkan 3 foto saat WhatsApp terbuka:
                        </p>
                        <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[#EFECE3]/85">
                          <li>Tampak jauh keseluruhan kebun</li>
                          <li>Tampak dekat batang &amp; piringan pohon</li>
                          <li>Kondisi daun &amp; pucuk tanaman</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Primary WA CTA */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-center text-sm font-bold text-[#11261C] shadow-[0_10px_24px_rgba(37,211,102,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0]"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Kirim Data &amp; Jadwalkan Konsultasi 15 Menit via WA</span>
                  </a>

                  <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#EFECE3]/70">
                    <Sparkles className="h-3 w-3 text-[#25D366]" aria-hidden="true" />
                    <span>Tanpa biaya konsultasi awal • Respon langsung tim lapangan</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
