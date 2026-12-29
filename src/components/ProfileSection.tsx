"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Sprout,
} from "lucide-react";
import { ParallaxFrame, Reveal } from "./MotionPrimitives";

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

const VIDEO_HIGHLIGHTS = [
  {
    icon: Camera,
    title: "Bukti Foto Setiap Kunjungan",
    desc: "Dokumentasi visual sebelum dan sesudah pengerjaan langsung dari lahan.",
  },
  {
    icon: ClipboardCheck,
    title: "Checklist SOP 1A & 1B",
    desc: "Setiap tahapan pembibitan hingga panen tercatat jelas dan berurutan.",
  },
  {
    icon: CheckCircle2,
    title: "Terpantau di Portal Klien",
    desc: "Pemilik kebun di kota bisa memantau progres & status tagihan kapan saja.",
  },
];

export function ProfileSection() {
  return (
    <section
      id="profil"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4A3525]" aria-hidden="true" />
            Profil SiTopiRimba
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Orang di Balik Kebun Anda
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Kami bekerja langsung di lapangan: dari pembibitan dan persiapan
            lahan, sampai perawatan kebun menuju panen cherry merah.
          </p>
        </Reveal>

        {/* Brand portrait + certification with subtle scroll parallax frames */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="organic-card flex h-full flex-col overflow-hidden border border-[#4A3525]/15 bg-[#F8F6F0]">
              <ParallaxFrame speed={16} className="aspect-square w-full">
                <Image
                  src="/collection/profil-siluet.jpeg"
                  alt="Siluet praktisi bertopi rimba, identitas visual SiTopiRimba"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </ParallaxFrame>
              <figcaption className="flex flex-1 flex-col justify-between border-t border-[#4A3525]/12 bg-white p-6">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#1B3B2B]">
                    Si Topi Rimba
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Topi rimba adalah ciri khas orang kebun: turun langsung ke
                    lahan, kena panas dan hujan, dan memastikan pekerjaan
                    selesai dengan benar. Itulah cara kami mengelola kebun kopi
                    pegunungan milik Anda.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="group mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-[#1B3B2B]/18 bg-[#F8F6F0] px-4 py-2 text-sm font-semibold text-[#1B3B2B] transition-all hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#F8F6F0]"
                >
                  <span>Baca Profil, Visi &amp; Misi Lengkap</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <figure className="organic-card relative h-full overflow-hidden border border-[#1B3B2B]/15 bg-[#1B3B2B]">
              <ParallaxFrame
                speed={20}
                className="h-80 w-full sm:h-[28rem] lg:h-full lg:min-h-[480px]"
              >
                <Image
                  src="/collection/sertifikasi-kemnaker.jpeg"
                  alt="Praktisi SiTopiRimba memegang dokumen sertifikasi pelatihan di podium Kemnaker"
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover object-[60%_30%]"
                />
              </ParallaxFrame>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11261C]/92 via-[#11261C]/20 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute right-0 bottom-0 left-0 p-6 text-[#F8F6F0]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/75 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase backdrop-blur-md">
                  <Award className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  Sertifikasi Pelatihan Resmi
                </span>
                <p className="mt-3 max-w-md font-serif text-lg leading-snug font-medium sm:text-xl">
                  Kompetensi yang dibuktikan lewat pelatihan resmi, bukan
                  sekadar pengalaman.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Field documentation gallery */}
        <div className="mt-14">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B3B2B]/10 text-[#1B3B2B]">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#1B3B2B] sm:text-2xl">
                Dokumentasi Pembibitan Kopi
              </h3>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
              Foto asli kegiatan pembibitan dan praktik lapangan. Bibit yang
              sehat adalah fondasi kebun yang produktif bertahun-tahun.
            </p>
          </Reveal>

          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {GALLERY.map((item, idx) => (
              <li key={item.src}>
                <Reveal delay={idx * 0.06}>
                  <figure className="organic-card group overflow-hidden border border-[#4A3525]/12 bg-white">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="px-4 py-3.5 text-xs font-semibold text-[#4A3525]">
                      {item.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Balanced Editorial Field Video Showcase */}
          <Reveal delay={0.08}>
            <div className="forest-sheen mt-8 grid items-center gap-8 rounded-[24px] border border-[#1B3B2B]/15 bg-[#11261C] p-6 shadow-xl sm:p-8 lg:grid-cols-12 lg:gap-10">
              {/* Framed Portrait Field Video */}
              <div className="flex justify-center lg:col-span-4">
                <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#F8F6F0]/18 bg-[#0B1B13] p-2 shadow-2xl">
                  <video
                    src="/collection/dokumentasi-lapangan.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/collection/pembibitan-tim.jpeg"
                    aria-label="Video dokumentasi kegiatan lapangan SiTopiRimba"
                    className="aspect-[9/16] w-full rounded-xl bg-[#11261C] object-cover"
                  >
                    Peramban Anda tidak mendukung pemutaran video.
                  </video>
                </div>
              </div>

              {/* Structured Right Column (Fills space purposefully with real operational proof) */}
              <div className="text-[#F8F6F0] lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#1B3B2B]/80 px-3.5 py-1 text-xs font-bold tracking-widest text-[#C8B69E] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                  Video Lapangan
                </span>
                <h4 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                  Lihat cara kerja kami langsung di kebun
                </h4>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EFECE3]/88 sm:text-[15px]">
                  Cuplikan singkat dari kegiatan lapangan tim SiTopiRimba.
                  Setiap proyek rehabilitasi maupun pembibitan kami
                  dokumentasikan secara berkala agar Anda tetap tenang meski
                  berada jauh di kota.
                </p>

                <ul className="mt-6 grid gap-3.5 sm:grid-cols-3">
                  {VIDEO_HIGHLIGHTS.map((hl) => {
                    const Icon = hl.icon;
                    return (
                      <li
                        key={hl.title}
                        className="rounded-2xl border border-[#F8F6F0]/14 bg-[#1B3B2B]/65 p-4 backdrop-blur-sm"
                      >
                        <Icon
                          className="h-4 w-4 text-[#25D366]"
                          aria-hidden="true"
                        />
                        <p className="mt-2.5 text-xs font-bold text-[#F8F6F0]">
                          {hl.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#EFECE3]/78">
                          {hl.desc}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/portal/login"
                    rel="nofollow"
                    prefetch={false}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#11261C] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B]"
                  >
                    <span>Lihat Portal Klien</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 px-5 py-2.5 text-xs font-semibold text-[#F8F6F0] transition-colors hover:border-[#F8F6F0]/45 hover:bg-[#1B3B2B]"
                  >
                    <span>Pelajari Cara Kerja Digital</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
