import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Sprout } from "lucide-react";

const GALLERY = [
  {
    src: "/collection/pembibitan-menyiram.jpeg",
    alt: "Tim mengisi polybag dengan media tanam dan menata bibit kopi di bedengan berpaparan bambu",
    caption: "Pengisian media tanam & penataan polybag",
  },
  {
    src: "/collection/pembibitan-tim.jpeg",
    alt: "Tim lapangan memindahkan dan memeriksa bibit kopi di area pembibitan beratap paranet",
    caption: "Seleksi dan pemindahan bibit",
  },
  {
    src: "/collection/pembibitan-polybag.jpeg",
    alt: "Praktisi menyiram ratusan bibit kopi dalam polybag di bawah naungan paranet",
    caption: "Penyiraman rutin di bawah naungan",
  },
];

export function ProfileSection() {
  return (
    <section
      id="profil"
      className="border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
            Profil SiTopiRimba
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Orang di Balik Kebun Anda
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Kami bekerja langsung di lapangan: dari pembibitan dan persiapan
            lahan, sampai perawatan kebun menuju panen cherry merah.
          </p>
        </div>

        {/* Brand portrait + certification */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#4A3525]/15 bg-[#F4F2EA] lg:col-span-5">
            <div className="relative aspect-square w-full">
              <Image
                src="/collection/profil-siluet.jpeg"
                alt="Siluet praktisi bertopi rimba, identitas visual SiTopiRimba"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-[#4A3525]/12 bg-white p-6">
              <p className="font-serif text-xl font-semibold text-[#1B3B2B]">
                Si Topi Rimba
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Topi rimba adalah ciri khas orang kebun: turun langsung ke
                lahan, kena panas dan hujan, dan memastikan pekerjaan selesai
                dengan benar. Itulah cara kami mengelola kebun kopi pegunungan
                milik Anda.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:text-[#4A3525]"
              >
                <span>Baca Profil, Visi &amp; Misi Lengkap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>

          <figure className="relative overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-[#1B3B2B] lg:col-span-7">
            <div className="relative h-80 w-full sm:h-[28rem] lg:h-full lg:min-h-[480px]">
              <Image
                src="/collection/sertifikasi-kemnaker.jpeg"
                alt="Praktisi SiTopiRimba memegang dokumen sertifikasi pelatihan di podium Kemnaker"
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover object-[60%_30%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#11261C]/90 via-[#11261C]/15 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute right-0 bottom-0 left-0 p-6 text-[#F8F6F0]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase backdrop-blur-sm">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Sertifikasi Pelatihan
                </span>
                <p className="mt-3 max-w-md font-serif text-lg leading-snug font-medium">
                  Kompetensi yang dibuktikan lewat pelatihan resmi, bukan
                  sekadar pengalaman.
                </p>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Field documentation gallery */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Sprout className="h-5 w-5 text-[#1B3B2B]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#1B3B2B] sm:text-2xl">
              Dokumentasi Pembibitan Kopi
            </h3>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
            Foto asli kegiatan pembibitan dan praktik lapangan. Bibit yang sehat
            adalah fondasi kebun yang produktif bertahun-tahun.
          </p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {GALLERY.map((item) => (
              <li key={item.src}>
                <figure className="overflow-hidden rounded-2xl border border-[#4A3525]/12 bg-white">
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

          {/* Field video */}
          <div className="mt-6 grid items-center gap-6 rounded-2xl border border-[#1B3B2B]/15 bg-[#1B3B2B] p-5 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8 sm:p-6">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/collection/pembibitan-tim.jpeg"
              aria-label="Video dokumentasi kegiatan lapangan SiTopiRimba"
              className="mx-auto aspect-[478/850] w-full max-w-[260px] rounded-xl bg-[#11261C] object-cover"
            >
              <source src="/collection/dokumentasi-lapangan.mp4" type="video/mp4" />
              Peramban Anda tidak mendukung pemutaran video.
            </video>
            <div className="text-[#F8F6F0]">
              <p className="text-xs font-semibold tracking-widest text-[#C8B69E] uppercase">
                Video Lapangan
              </p>
              <h4 className="mt-2 font-serif text-xl font-semibold sm:text-2xl">
                Lihat cara kerja kami langsung
              </h4>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EFECE3]/85">
                Cuplikan 10 detik dari kegiatan lapangan. Setiap proyek kami
                dokumentasikan dengan foto dan catatan, lalu bisa Anda pantau
                lewat Portal Klien.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
