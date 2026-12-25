"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "./BrandMark";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "Masalah Kebun", href: "/#masalah-kebun" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Tentang", href: "/about" },
  { label: "Dokumentasi", href: "/#dokumentasi" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#5C3D1E]/10 bg-[#F4F2EA]/95 shadow-[0_2px_16px_rgba(92,61,30,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-[#F4F2EA]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C3D1E]"
        >
          <BrandMark className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]" />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#5C3D1E] sm:text-xl">
              SiTopiRimba
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#73502E] uppercase">
              Dari Hutan ke Cangkir
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1F2937]/85 transition-colors hover:text-[#5C3D1E] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C3D1E]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={DEFAULT_ASSESSMENT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#1F140A] shadow-sm transition-all hover:bg-[#1EBE5B] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3D1E] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Gratis</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#5C3D1E]/15 text-[#5C3D1E] transition-colors hover:bg-[#5C3D1E]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3D1E] lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Navigasi Seluler"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#5C3D1E]/10 bg-[#F4F2EA] lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 pt-3 pb-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#1F2937] transition-colors hover:bg-[#5C3D1E]/5 hover:text-[#5C3D1E]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <a
                  href={DEFAULT_ASSESSMENT_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-[#1F140A] shadow-sm transition-colors hover:bg-[#1EBE5B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Konsultasi Gratis via WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
