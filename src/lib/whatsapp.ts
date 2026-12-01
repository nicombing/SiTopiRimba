export const WHATSAPP_NUMBER = "6281234567890";

export interface FarmAssessmentData {
  location: string;
  area: string;
  coffeeInfo: string;
  lastMaintained: string;
}

export const AREA_OPTIONS = [
  "< 0,5 Ha",
  "0,5 – 1 Ha",
  "1 – 2 Ha",
  "> 2 Ha",
] as const;

export const MAINTENANCE_OPTIONS = [
  "< 6 bulan lalu",
  "6 – 12 bulan lalu",
  "> 1 tahun terbengkalai",
  "Tidak tahu",
] as const;

export const QUICK_LOCATIONS = [
  "Lembang / ±1.300 MDPL",
  "Cisarua / ±1.200 MDPL",
  "Cipanas / ±1.150 MDPL",
  "Sukajaya / ±1.050 MDPL",
] as const;

export function buildWhatsAppMessage(data: FarmAssessmentData): string {
  const location = data.location.trim() || "(Belum diisi — mis. Cisarua / ±1.200 MDPL)";
  const area = data.area || "0,5 – 1 Ha";
  const coffeeInfo = data.coffeeInfo.trim() || "(Belum diisi — mis. Arabika, ±5 tahun)";
  const lastMaintained = data.lastMaintained || "> 1 tahun terbengkalai";

  return [
    "Halo tim SiTopiRimba, saya ingin jadwalkan konsultasi 15 menit (gratis) untuk cek kondisi kebun kopi saya:",
    "",
    `• Lokasi / MDPL: ${location}`,
    `• Perkiraan Luas: ${area}`,
    `• Jenis & Umur Kopi: ${coffeeInfo}`,
    `• Terakhir Dirawat: ${lastMaintained}`,
    "",
    "Saya juga akan melampirkan 3 foto kebun (tampak jauh, dekat batang pohon, dan kondisi daun) setelah pesan ini terkirim. Terima kasih!",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_ASSESSMENT_WA_URL = buildWhatsAppUrl(
  [
    "Halo tim SiTopiRimba, saya ingin konsultasi gratis 15 menit mengenai kondisi kebun kopi saya.",
    "",
    "• Lokasi / Kecamatan:",
    "• Perkiraan Luas Lahan:",
    "• Kondisi Saat Ini:",
    "",
    "Saya siap kirim 3 foto kebun untuk diagnosa awal.",
  ].join("\n")
);
