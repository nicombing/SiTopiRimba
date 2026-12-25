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

export function Footer() {
  return (
    <footer className="bg-[#11261C] text-[#EFECE3]">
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
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#0B2418] transition-colors hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#F8F6F0]/12 pt-6 pb-16 text-xs text-[#EFECE3]/60 sm:flex-row md:pb-0">
          <p>
            © 2026 SiTopiRimba — Dari Hutan ke Cangkir. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-[#F8F6F0]">
              Tentang Kami
            </Link>
            <Link href="/#masalah-kebun" className="hover:text-[#F8F6F0]">
              Masalah Kebun
            </Link>
            <Link href="/#cara-kerja" className="hover:text-[#F8F6F0]">
              Cara Kerja
            </Link>
            <Link href="/#layanan" className="hover:text-[#F8F6F0]">
              Layanan
            </Link>
            <Link href="/#dokumentasi" className="hover:text-[#F8F6F0]">
              Dokumentasi
            </Link>
            <Link href="/portal" className="hover:text-[#F8F6F0]">
              Portal Klien
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
