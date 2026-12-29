import React from "react";
import type { Metadata } from "next";
import { PRIVATE_ROBOTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wawancara Brand Guidelines — SiTopiRimba",
  description:
    "Halaman wawancara internal penyusunan Brand Guidelines resmi SiTopiRimba (Dari Hutan ke Cangkir).",
  robots: PRIVATE_ROBOTS,
};

export default function BrandInterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
