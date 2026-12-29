import React from "react";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Tentang SiTopiRimba — Filosofi, Visi Misi & Manajemen Digital | Dari Hutan ke Cangkir",
  description:
    "Profil resmi SiTopiRimba: filosofi pendirian, visi dan misi, sertifikasi lapangan, kolaborasi KTH, serta ekosistem manajemen kebun kopi digital (1A & 1B).",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    siteName: SITE_NAME,
    url: `${SITE_URL}/about`,
    title: "Tentang SiTopiRimba — Dari Hutan ke Cangkir",
    description:
      "Mengenal filosofi, visi-misi, kredibilitas lapangan, dan sistem pengelolaan kebun kopi pegunungan berbasis digital dari SiTopiRimba.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/collection/sertifikasi-kemnaker.jpeg",
        alt: "Sertifikasi lapangan praktisi SiTopiRimba",
      },
      { url: "/logo.png", width: 512, height: 512, alt: "Logo SiTopiRimba" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang SiTopiRimba — Dari Hutan ke Cangkir",
    description:
      "Filosofi pendirian, visi-misi, sertifikasi lapangan, dan ekosistem manajemen kebun kopi digital SiTopiRimba.",
    images: ["/collection/sertifikasi-kemnaker.jpeg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
