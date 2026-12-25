import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SiTopiRimba — Dari Hutan ke Cangkir | Rehabilitasi & Perawatan Kebun Kopi Pegunungan",
  description:
    "Layanan survei, rehabilitasi, dan pendampingan perawatan kebun kopi skala 0,5 – 2 hektar di kawasan Lembang, Cisarua, Cipanas, dan Sukajaya, Jawa Barat.",
  keywords: [
    "rehabilitasi kebun kopi",
    "perawatan kebun kopi",
    "jasa perawatan kebun kopi Jawa Barat",
    "kebun kopi Lembang",
    "kebun kopi Cisarua",
    "kebun kopi Cipanas",
    "kebun kopi Sukajaya",
    "SiTopiRimba",
  ],
  openGraph: {
    title: "SiTopiRimba — Dari Hutan ke Cangkir",
    description:
      "Punya kebun kopi pegunungan yang terbengkalai? Kami bantu pulihkan hingga berproduksi berkelanjutan di Lembang, Cisarua, Cipanas, dan Sukajaya.",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Logo SiTopiRimba" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#5C3D1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#F4F2EA] text-[#1F2937] antialiased selection:bg-[#5C3D1E] selection:text-[#F4F2EA]">
        {children}
      </body>
    </html>
  );
}
