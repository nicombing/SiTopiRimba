import React from "react";
import Image from "next/image";
import { Award, Building2, MapPin, Sprout, Users } from "lucide-react";
import { SectionBeans } from "@/components/CoffeeBeanParallax";

const GALLERY = [
  {
    src: "/collection/pembibitan-menyiram.jpeg",
    alt: "Tim mengisi polybag dengan media tanam dan menata bibit kopi di bedengan bambu",
    caption: "Pengisian media tanam & penataan polybag bibit kopi",
  },
  {
    src: "/collection/pembibitan-tim.jpeg",
    alt: "Tim lapangan memindahkan dan memeriksa bibit kopi di area pembibitan paranet",
    caption: "Seleksi dan pemindahan bibit di bawah naungan",
  },
  {
    src: "/collection/pembibitan-polybag.jpeg",
    alt: "Praktisi menyiram bibit kopi dalam polybag secara rutin di bawah paranet",
    caption: "Perawatan penyiraman rutin oleh praktisi lapangan",
  },
];

const INSTITUTIONAL_PILLARS = [
  {
    icon: Award,
    title: "Kompetensi Tersertifikasi",
    detail:
      "Didukung pelatihan resmi pertanian dan budidaya kopi, termasuk dokumentasi kegiatan pembibitan di BPVP.",
  },
  {
    icon: Users,
    title: "Pemberdayaan Lokal (KTH)",
    detail:
      "Berkolaborasi bersama Kelompok Tani Hutan (KTH) setempat agar operasional berjalan berkelanjutan di desa sekitar kebun.",
  },
  {
    icon: Building2,
    title: "Kesiapan Kerja Sama Resmi",
    detail:
      "Struktur kerja jelas berbasis kontrak tahap layanan (1A/1B), dokumentasi pekerjaan, dan pencatatan tagihan transparan.",
  },
  {
    icon: MapPin,
    title: "Fokus Wilayah Strategis",
    detail:
      "Operasional lapangan terfokus di koridor pegunungan Jawa Barat: Cisarua, Lembang, Cipanas, dan Sukajaya.",
  },
];

export function CredentialsProof() {
  return (
    <section
      id="kredibilitas"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <SectionBeans variant="green-left" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
            04 • Kredibilitas &amp; Bukti Lapangan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Dokumentasi Nyata di Balik Setiap Komitmen
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Seluruh foto dan video di bawah adalah dokumentasi asli aktivitas
            tim lapangan, pembibitan, serta sertifikasi kompetensi yang menjadi
            fondasi SiTopiRimba.
          </p>
        </div>

        {/* Institutional Readiness Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {item.detail}
                </p>
              </article>
            );
          })}
        </div>

        {/* Real Field Gallery */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2 text-[#1B3B2B]">
            <Sprout className="h-5 w-5 text-[#4A3525]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold">
              Arsip Kegiatan Pembibitan
            </h3>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {GALLERY.map((item) => (
              <li key={item.src}>
                <figure className="overflow-hidden rounded-2xl border border-[#4A3525]/15 bg-white">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-[#4B5563]">
                    {item.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        {/* Field Video Card */}
        <div className="no-print mt-6 grid items-center gap-6 rounded-2xl border border-[#1B3B2B]/15 bg-[#1B3B2B] p-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-8 sm:p-6">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/collection/pembibitan-tim.jpeg"
            aria-label="Video dokumentasi lapangan SiTopiRimba"
            className="mx-auto aspect-[478/850] w-full max-w-[220px] rounded-xl bg-[#11261C] object-cover"
          >
            <source src="/collection/dokumentasi-lapangan.mp4" type="video/mp4" />
            Peramban Anda tidak mendukung pemutaran video.
          </video>
          <div className="text-[#F8F6F0]">
            <p className="text-xs font-semibold tracking-widest text-[#C8B69E] uppercase">
              Cuplikan Lapangan (10 Detik)
            </p>
            <h4 className="mt-2 font-serif text-2xl font-semibold">
              Bukti Kerja Nyata, Bukan Sekadar Presentasi
            </h4>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EFECE3]/85">
              Setiap sesi pertemuan dapat disertai peninjauan langsung ke
              kegiatan pembibitan atau demo live Portal Klien agar mitra dan
              investor dapat menilai kesiapan operasional secara objektif.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
