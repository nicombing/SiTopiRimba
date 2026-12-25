"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Camera,
  Copy,
  Check,
  MapPin,
  Sparkles,
  ChevronDown,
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
      <SectionBeans variant="mixed" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid items-start gap-8 lg:grid-cols-12"
        >
          {/* Left: 4 Simple Inputs */}
          <div className="rounded-2xl border border-[#1B3B2B]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              {/* Input 1: Kecamatan / MDPL */}
              <div>
                <label
                  htmlFor="farm-location"
                  className="block text-sm font-semibold text-[#1B3B2B]"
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
                  className="mt-2 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                />
                {/* Quick location chips */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {QUICK_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, location: loc }))
                      }
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                        formData.location === loc
                          ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0]"
                          : "border-[#1B3B2B]/15 bg-[#F8F6F0] text-[#4A3525] hover:border-[#1B3B2B]/40"
                      }`}
                    >
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {loc.split(" / ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input 2: Perkiraan Luas Lahan */}
              <div>
                <label
                  htmlFor="farm-area"
                  className="block text-sm font-semibold text-[#1B3B2B]"
                >
                  2. Perkiraan Luas Lahan
                </label>
                <div className="relative mt-2">
                  <select
                    id="farm-area"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, area: e.target.value }))
                    }
                    className="block w-full appearance-none rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 py-3 pr-10 pl-4 text-sm text-[#1F2937] transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                  >
                    {AREA_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#4A3525]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Input 3: Jenis & Perkiraan Umur Kopi */}
              <div>
                <label
                  htmlFor="farm-coffee"
                  className="block text-sm font-semibold text-[#1B3B2B]"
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
                  className="mt-2 block w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                />
              </div>

              {/* Input 4: Terakhir Dirawat Kapan */}
              <div>
                <label
                  htmlFor="farm-maintenance"
                  className="block text-sm font-semibold text-[#1B3B2B]"
                >
                  4. Terakhir Dirawat Kapan?
                </label>
                <div className="relative mt-2">
                  <select
                    id="farm-maintenance"
                    value={formData.lastMaintained}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        lastMaintained: e.target.value,
                      }))
                    }
                    className="block w-full appearance-none rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 py-3 pr-10 pl-4 text-sm text-[#1F2937] transition-colors focus:border-[#1B3B2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/15"
                  >
                    {MAINTENANCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#4A3525]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live WhatsApp Preview + 3-Photo Reminder */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-[#11261C] text-[#F8F6F0] shadow-lg">
              {/* Mock WA header bar */}
              <div className="flex items-center justify-between border-b border-[#F8F6F0]/10 bg-[#1B3B2B] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                  <span className="text-xs font-semibold tracking-wide text-[#F8F6F0]">
                    Pratinjau Pesan WhatsApp
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F8F6F0]/20 px-2.5 py-1 text-xs font-medium text-[#EFECE3] transition-colors hover:bg-[#F8F6F0]/10"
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
                <div className="rounded-xl rounded-tr-sm bg-[#E7F8EC] p-4 text-xs leading-relaxed whitespace-pre-line text-[#11261C] shadow-inner sm:text-[13px]">
                  {previewMessage}
                </div>

                {/* 3-Photo Reminder Card */}
                <div className="mt-4 rounded-xl border border-[#25D366]/30 bg-[#1B3B2B]/80 p-4">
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
                  className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-center text-sm font-bold text-[#11261C] shadow-[0_8px_20px_rgba(37,211,102,0.28)] transition-all hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Kirim Data &amp; Jadwalkan Konsultasi 15 Menit via WA</span>
                </a>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#EFECE3]/65">
                  <Sparkles className="h-3 w-3 text-[#25D366]" aria-hidden="true" />
                  <span>Tanpa biaya konsultasi awal • Respon langsung tim lapangan</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
