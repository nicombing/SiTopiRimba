import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, MapPin, ShieldCheck, Layers, MonitorCheck } from "lucide-react";

const EXECUTIVE_FACTS = [
  {
    icon: MapPin,
    label: "Wilayah Operasi",
    value: "4 Kecamatan",
    detail: "Lembang, Cisarua, Cipanas & Sukajaya",
  },
  {
    icon: Layers,
    label: "Standar Layanan",
    value: "1A & 1B",
    detail: "5 tahap terukur per jenis layanan",
  },
  {
    icon: MonitorCheck,
    label: "Pengawasan Digital",
    value: "Portal Klien",
    detail: "Foto bertanggal, progres & tagihan",
  },
  {
    icon: ShieldCheck,
    label: "Fondasi Kredibilitas",
    value: "Tersertifikasi",
    detail: "Pelatihan resmi & kolaborasi KTH",
  },
];

const JUMP_LINKS = [
  { label: "Filosofi & Asal-Usul", href: "#filosofi" },
  { label: "Visi & Misi", href: "#visi-misi" },
  { label: "Manajemen Digital", href: "#manajemen-digital" },
  { label: "Kredibilitas", href: "#kredibilitas" },
  { label: "Kolaborasi", href: "#kolaborasi" },
];

export function AboutHero() {
  return (
    <section
      aria-label="Profil Resmi SiTopiRimba"
      className="relative overflow-hidden border-b border-[#5C3D1E]/15 bg-[#5C3D1E] text-[#F4F2EA]"
    >
      {/* Subtle atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 60% at 15% 20%, rgba(37,211,102,0.28), transparent 65%), radial-gradient(ellipse 65% 55% at 90% 80%, rgba(200,182,158,0.22), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Executive positioning */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4F2EA]/25 bg-[#2F1E0E]/70 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#C8B69E] uppercase">
              <span>Profil Resmi • Dari Hutan ke Cangkir</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-[1.18] font-semibold tracking-tight text-[#F4F2EA] sm:text-4xl lg:text-[2.75rem]">
              Membangun Ulang Standar Pengelolaan Kebun Kopi
              Pegunungan—Berbasis Lapangan, Transparan secara Digital.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EAE4D7]/90 sm:text-lg">
              SiTopiRimba hadir sebagai mitra strategis bagi pemilik lahan,
              investor, dan pemangku kepentingan yang ingin memulihkan dan
              mengelola kebun kopi skala 0,5 – 2 hektar di Jawa Barat dengan
              disiplin SOP dan pelaporan digital yang bisa diaudit.
            </p>

            {/* Quick jump anchors (hidden when printing) */}
            <nav
              aria-label="Navigasi Profil"
              className="no-print mt-7 flex flex-wrap gap-2"
            >
              {JUMP_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-[#F4F2EA]/20 bg-[#2F1E0E]/55 px-3.5 py-1.5 text-xs font-medium text-[#EAE4D7] transition-colors hover:border-[#25D366]/60 hover:bg-[#2F1E0E] hover:text-[#F4F2EA]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="no-print mt-6 flex flex-wrap items-center gap-4 text-sm">
              <a
                href="#manajemen-digital"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-[#1F140A] shadow-sm transition-colors hover:bg-[#1EBE5B]"
              >
                Lihat Ekosistem Digital
              </a>
              <Link
                href="/portal/login"
                className="font-medium text-[#EAE4D7] underline underline-offset-4 transition-colors hover:text-[#F4F2EA]"
              >
                Buka Demo Portal Klien →
              </Link>
            </div>
          </div>

          {/* Authentic identity collage */}
          <div className="grid grid-cols-12 items-stretch gap-3 lg:col-span-5">
            <figure className="col-span-5 flex flex-col overflow-hidden rounded-2xl border border-[#F4F2EA]/20 bg-[#F4F2EA] shadow-xl">
              <div className="relative min-h-[210px] w-full flex-1">
                <Image
                  src="/collection/profil-siluet.jpeg"
                  alt="Siluet Si Topi Rimba sebagai simbol praktisi lapangan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 40vw, 220px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="shrink-0 bg-[#2F1E0E] px-3 py-2.5 text-center text-[11px] font-medium text-[#C8B69E]">
                Identitas Lapangan
              </figcaption>
            </figure>

            <figure className="col-span-7 overflow-hidden rounded-2xl border border-[#F4F2EA]/20 bg-[#2F1E0E] shadow-xl">
              <div className="relative aspect-[4/5] h-full w-full">
                <Image
                  src="/collection/sertifikasi-kemnaker.jpeg"
                  alt="Praktisi SiTopiRimba memegang dokumen sertifikasi pelatihan di podium Kemnaker"
                  fill
                  priority
                  sizes="(max-width: 1024px) 55vw, 310px"
                  className="object-cover object-[58%_25%]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#2F1E0E]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute right-0 bottom-0 left-0 flex items-center gap-1.5 p-3 text-[11px] font-semibold text-[#F4F2EA]">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>Pelatihan Resmi Tersertifikasi</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Executive fact strip */}
        <dl className="mt-12 grid gap-4 border-t border-[#F4F2EA]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {EXECUTIVE_FACTS.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="rounded-xl border border-[#F4F2EA]/12 bg-[#2F1E0E]/50 p-4"
              >
                <div className="flex items-center gap-2 text-[#25D366]">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <dt className="text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase">
                    {fact.label}
                  </dt>
                </div>
                <dd className="mt-2 font-serif text-xl font-semibold text-[#F4F2EA]">
                  {fact.value}
                </dd>
                <p className="mt-0.5 text-xs text-[#EAE4D7]/75">{fact.detail}</p>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
