import React from "react";
import type { Metadata } from "next";
import { AppShell } from "@/components/portal/AppShell";
import { PRIVATE_ROBOTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Panel Admin — SiTopiRimba",
  robots: PRIVATE_ROBOTS,
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell area="admin">{children}</AppShell>;
}
