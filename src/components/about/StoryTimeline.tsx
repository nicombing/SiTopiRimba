import React from "react";
import { AlertCircle, CheckCircle2, Compass } from "lucide-react";
import { SectionBeans } from "@/components/CoffeeBeanParallax";

const MILESTONES = [
  {
    phase: "Tahap 01",
    title: "Pelatihan & Sertifikasi Resmi",
    detail:
      "Berawal dari penguatan kompetensi teknis pertanian dan budidaya kopi melalui pelatihan resmi serta praktik pembibitan terstruktur.",
  },
  {
    phase: "Tahap 02",
    title: "Kerja Lapangan & Kolaborasi KTH",
    detail:
      "Turun langsung di lahan pegunungan Jawa Barat bersama petani lokal dan Kelompok Tani Hutan (KTH) untuk membangun ritme kerja nyata.",
  },
  {
    phase: "Tahap 03",
    title: "Standarisasi SOP Layanan 1A & 1B",
    detail:
      "Merangkum pengalaman lapangan menjadi alur kerja 5 tahap yang jelas—mulai dari pembibitan & persiapan lahan hingga perawatan menuju panen.",
  },
  {
    phase: "Tahap 04",
    title: "Formalisasi Usaha & Sistem Digital",
    detail:
      "Memasuki tahap badan usaha resmi dengan dukungan Portal Klien, panel pelaporan lapangan, dan operasi digital terukur.",
  },
];

export function StoryTimeline() {
  return (
    <section
      id="filosofi"
      className="topo-pattern relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-16 sm:py-24"
    >
      <SectionBeans variant="green-right" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Philosophy Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
              01 • Filosofi &amp; Latar Belakang
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Mengapa Bernama SiTopiRimba?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <strong className="font-semibold text-[#1B3B2B]">
                Topi rimba
              </strong>{" "}
              bukan sekadar simbol. Ia adalah atribut orang yang benar-benar
              bekerja di kebun—berdiri di bawah hujan dan terik, memeriksa akar
              bibit, memangkas cabang tua, dan memastikan pekerjaan selesai
              sesuai standar.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Tagline{" "}
              <strong className="font-semibold text-[#4A3525]">
                &ldquo;Dari Hutan ke Cangkir&rdquo;
              </strong>{" "}
              mencerminkan keyakinan kami: kopi berkualitas tidak lahir di meja
              roasting semata, melainkan dari hutan pegunungan dan kebun yang
              dikelola dengan hormat, disiplin, dan kejujuran sejak hari
              pertama.
            </p>
          </div>

          {/* Problem vs New Standard Contrast */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <article className="rounded-2xl border border-[#4A3525]/20 bg-white p-6">
              <div className="flex items-center gap-2 text-[#4A3525]">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold">
                  Realitas Lama di Lapangan
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
                <li>
                  • Pemilik lahan &amp; investor tinggal di kota tanpa waktu
                  mengawasi perawatan rutin.
                </li>
                <li>
                  • Kebun kopi perlahan tertutup gulma, tajuk rimbun, dan hasil
                  panen menurun.
                </li>
                <li>
                  • Pekerjaan berjalan tanpa SOP tertulis; laporan hanya lisan
                  tanpa bukti foto bertanggal.
                </li>
                <li>
                  • Kepercayaan tergerus karena biaya keluar terus tanpa jejak
                  progres yang jelas.
                </li>
              </ul>
            </article>

            <article className="rounded-2xl border border-[#1B3B2B]/25 bg-[#1B3B2B] p-6 text-[#F8F6F0]">
              <div className="flex items-center gap-2 text-[#25D366]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-lg font-semibold text-[#F8F6F0]">
                  Pendekatan SiTopiRimba
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#EFECE3]/90">
                <li>
                  • Survei awal jujur berbasis kondisi tanah, naungan, dan
                  kesehatan pohon nyata.
                </li>
                <li>
                  • Pengerjaan mengikuti SOP 5 tahap yang transparan:{" "}
                  <strong>1A</strong> atau <strong>1B</strong>.
                </li>
                <li>
                  • Setiap kunjungan didokumentasikan dengan foto asli &amp;
                  catatan di Portal Klien.
                </li>
                <li>
                  • Bekerja bersama petani lokal &amp; KTH agar nilai ekonomi
                  bertahan jangka panjang.
                </li>
              </ul>
            </article>
          </div>
        </div>

        {/* Founding Journey Milestones */}
        <div className="mt-14 rounded-2xl border border-[#1B3B2B]/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#1B3B2B]">
            <Compass className="h-5 w-5 text-[#4A3525]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold sm:text-2xl">
              Perjalanan Pembentukan &amp; Evolusi
            </h3>
          </div>

          <ol className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item, idx) => (
              <li
                key={item.phase}
                className="relative flex flex-col border-t-2 border-[#1B3B2B]/20 pt-4"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-[#EFECE3] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#4A3525]">
                  {item.phase}
                </span>
                <span
                  className="mt-2 font-serif text-xs font-semibold text-[#1B3B2B]/55"
                  aria-hidden="true"
                >
                  0{idx + 1}
                </span>
                <h4 className="mt-1 font-serif text-lg leading-snug font-semibold text-[#1B3B2B]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
