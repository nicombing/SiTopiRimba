import React from "react";
import { Eye, Target, Shield, Sprout, Handshake } from "lucide-react";
import { SectionBeans } from "@/components/CoffeeBeanParallax";

const MISSIONS = [
  {
    number: "01",
    title: "Memulihkan Aset Lahan Produktif",
    description:
      "Merehabilitasi kebun kopi pegunungan yang terbengkalai menjadi lahan sehat, rapi, dan kembali siap berproduksi secara berkelanjutan.",
  },
  {
    number: "02",
    title: "Menerapkan SOP Budidaya Terukur",
    description:
      "Menjalankan standar kerja lapangan yang jelas dan terdokumentasi—melalui alur 1A (Pembibitan & Persiapan Lahan) dan 1B (Perawatan hingga Panen).",
  },
  {
    number: "03",
    title: "Menghadirkan Transparansi Digital Penuh",
    description:
      "Memberikan ketenangan bagi pemilik lahan, mitra, dan investor melalui pelaporan progres, foto lapangan bertanggal, dan status tagihan di Portal Klien.",
  },
  {
    number: "04",
    title: "Memberdayakan Ekosistem Lokal",
    description:
      "Tumbuh berdampingan bersama petani lokal dan Kelompok Tani Hutan (KTH) dengan tata kelola yang adil dan bertanggung jawab terhadap lingkungan.",
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Jujur & Tanpa Klaim Palsu",
    description:
      "Kami tidak menjanjikan persentase panen instan. Kami menampilkan fakta lapangan, jumlah tahap selesai, dan foto nyata apa adanya.",
  },
  {
    icon: Sprout,
    title: "Disiplin Teknis Lapangan",
    description:
      "Mulai dari lubang tanam 60×60 cm yang didiamkan 3 bulan hingga pemangkasan tajuk terukur—hasil baik lahir dari proses yang sabar dan benar.",
  },
  {
    icon: Handshake,
    title: "Kemitraan Jangka Panjang",
    description:
      "Kebun kopi adalah investasi bertahun-tahun. Kami merancang hubungan kerja yang selaras antara pemilik lahan, tim lapangan, dan pasar green bean.",
  },
];

export function VisionMission() {
  return (
    <section
      id="visi-misi"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <SectionBeans variant="roasted-left" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
            02 • Visi, Misi &amp; Nilai Inti
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Arah Jangka Panjang yang Menjadi Pegangan Kami
          </h2>
        </div>

        {/* High-contrast Vision Feature Card */}
        <div className="mt-10 rounded-2xl bg-[#11261C] p-8 text-[#F8F6F0] shadow-lg sm:p-10">
          <div className="flex items-center gap-2 text-[#25D366]">
            <Eye className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              Visi SiTopiRimba
            </span>
          </div>
          <blockquote className="mt-4 max-w-4xl font-serif text-2xl leading-snug font-medium text-[#F8F6F0] sm:text-3xl">
            Menjadi mitra pengelolaan kebun kopi pegunungan paling tepercaya di
            Indonesia yang menyatukan keahlian agronomi lapangan, pemberdayaan
            masyarakat hutan, dan transparansi manajemen digital.
          </blockquote>
        </div>

        {/* 4 Mission Pillars */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2 text-[#1B3B2B]">
            <Target className="h-5 w-5 text-[#4A3525]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold sm:text-2xl">
              Misi Kami
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {MISSIONS.map((m) => (
              <article
                key={m.number}
                className="flex gap-4 rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] font-serif text-sm font-bold text-[#F8F6F0]">
                  {m.number}
                </span>
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                    {m.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {m.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3 Core Values */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <article
                key={val.title}
                className="rounded-2xl border border-[#4A3525]/15 bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#4A3525]/10 text-[#4A3525]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h4 className="mt-4 font-serif text-lg font-semibold text-[#1B3B2B]">
                  {val.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {val.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
