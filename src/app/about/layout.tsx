import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Tentang SiTopiRimba — Filosofi, Visi Misi & Manajemen Digital | Dari Hutan ke Cangkir",
  description:
    "Profil resmi SiTopiRimba: filosofi pendirian, visi dan misi, sertifikasi lapangan, kolaborasi KTH, serta ekosistem manajemen kebun kopi digital (1A & 1B).",
  openGraph: {
    title: "Tentang SiTopiRimba — Dari Hutan ke Cangkir",
    description:
      "Mengenal filosofi, visi-misi, kredibilitas lapangan, dan sistem pengelolaan kebun kopi pegunungan berbasis digital dari SiTopiRimba.",
    type: "website",
    locale: "id_ID",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
