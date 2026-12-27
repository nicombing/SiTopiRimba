"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "./BrandMark";
import { ScrollProgressBar } from "./MotionPrimitives";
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
          ? "border-b border-[#1B3B2B]/12 bg-[#F8F6F0]/92 shadow-[0_4px_24px_rgba(17,38,28,0.08)] backdrop-blur-lg"
          : "border-b border-[#1B3B2B]/5 bg-[#F8F6F0]/88 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B2B]"
        >
          <BrandMark className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-[1.04]" />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#1B3B2B] sm:text-xl">
              SiTopiRimba
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#4A3525] uppercase">
              Dari Hutan ke Cangkir
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#1F2937]/85 transition-colors hover:text-[#1B3B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-2 left-3 h-[2px] origin-left scale-x-0 rounded-full bg-[#25D366] transition-transform duration-200 group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={DEFAULT_ASSESSMENT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#11261C] shadow-[0_4px_14px_rgba(37,211,102,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-[0_8px_20px_rgba(37,211,102,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] sm:inline-flex"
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
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#1B3B2B]/15 bg-white/60 text-[#1B3B2B] transition-colors hover:bg-[#1B3B2B]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Biophilic Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Navigasi Seluler"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#1B3B2B]/10 bg-[#F8F6F0]/98 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 pt-3 pb-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium text-[#1F2937] transition-colors hover:bg-[#1B3B2B]/6 hover:text-[#1B3B2B]"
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
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#11261C] shadow-sm transition-colors hover:bg-[#1EBE5B]"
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
