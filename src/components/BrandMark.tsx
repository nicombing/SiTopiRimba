import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden rounded-[10px] border border-[#5C3D1E]/25 bg-[#F4F2EA] shadow-xs ${className}`}
    >
      <Image
        src="/collection/profil-siluet.jpeg"
        alt="Logo SiTopiRimba"
        fill
        sizes="48px"
        className="object-cover object-center"
      />
    </span>
  );
}
