import React from "react";
import type { Metadata } from "next";
import { PRIVATE_ROBOTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing OS — SiTopiRimba | Digital Marketing Plan & Dashboard",
  description:
    "Pusat komando departemen digital marketing SiTopiRimba: rencana 90 hari, pipeline konten, ritme mingguan, KPI funnel, dan stack Rp 0 berbasis AI.",
  robots: PRIVATE_ROBOTS,
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
