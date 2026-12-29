import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wawancara Brand Guidelines — SiTopiRimba",
  description:
    "Halaman wawancara internal penyusunan Brand Guidelines resmi SiTopiRimba (Dari Hutan ke Cangkir).",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BrandInterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
