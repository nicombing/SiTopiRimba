import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";

const COVERAGE_AREAS = [
  "Cisarua",
  "Lembang",
  "Cipanas",
  "Sukajaya",
  "Bandung",
  "Jabodetabek",
];

const FOOTER_LINKS = [
  { href: "/about", label: "Tentang Kami" },
  { href: "/#masalah-kebun", label: "Masalah Kebun" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
  { href: "/#layanan", label: "Layanan" },
  { href: "/#dokumentasi", label: "Dokumentasi" },
  { href: "/portal", label: "Portal Klien", nofollow: true },
];

export function Footer() {
  return (
    <footer className="relative bg-[#11261C] text-[#EFECE3]">
      {/* Subtle forest-to-emerald hairline accent */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#25D366]/45 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-serif text-lg font-semibold text-[#F8F6F0]">
                  SiTopiRimba
                </p>
                <p className="text-xs tracking-wider text-[#C8B69E] uppercase">
                  Dari Hutan ke Cangkir
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EFECE3]/80">
              Layanan survei, rehabilitasi, dan pendampingan pengelolaan kebun
              kopi pegunungan berkelanjutan berbasis di Jawa Barat.
            </p>
          </div>

          {/* Coverage Areas */}
          <div className="md:col-span-4">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#C8B69E] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              <span>Area Layanan Survei &amp; Lapangan</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COVERAGE_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-[#F8F6F0]/15 bg-[#1B3B2B]/70 px-3 py-1 text-xs font-medium text-[#EFECE3]"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#EFECE3]/65">
              Di luar area survei? Tersedia Kelas &amp; Modul SOP Jarak Jauh.
            </p>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest text-[#C8B69E] uppercase">
              Mulai Konsultasi
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#EFECE3]/80">
              Ngobrol 15 menit gratis untuk diagnosa awal kondisi kebun Anda.
            </p>
            <a
              href={DEFAULT_ASSESSMENT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#11261C] transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F8F6F0]/12 pt-5 pb-16 text-xs text-[#EFECE3]/70 sm:flex-row md:pb-0">
          <p>
            © 2026 SiTopiRimba — Dari Hutan ke Cangkir. Seluruh hak cipta
            dilindungi.
          </p>
          <nav
            aria-label="Navigasi Footer"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                rel={link.nofollow ? "nofollow" : undefined}
                prefetch={link.nofollow ? false : undefined}
                className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 transition-colors hover:text-[#F8F6F0]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
