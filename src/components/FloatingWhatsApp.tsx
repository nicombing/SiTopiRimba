"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";

/**
 * Mobile floating WhatsApp CTA that appears only after scrolling past the Hero
 * and automatically tucks away when the #konsultasi section is in view so it
 * never obstructs Hero trust pills or the WhatsApp builder CTA.
 */
export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [inConsultSection, setInConsultSection] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const consultEl = document.getElementById("konsultasi");
    let observer: IntersectionObserver | null = null;
    if (consultEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          setInConsultSection(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.25 }
      );
      observer.observe(consultEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !inConsultSection;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.94 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed right-4 bottom-4 z-40 md:hidden"
        >
          <a
            href={DEFAULT_ASSESSMENT_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi Gratis via WhatsApp"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#11261C] shadow-[0_10px_28px_rgba(17,38,28,0.38)] ring-2 ring-[#F8F6F0]/90 transition-transform active:scale-95"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Konsultasi WA</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
