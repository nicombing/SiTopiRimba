import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const LAST_MODIFIED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/after-rehabilitated.jpg`,
        `${SITE_URL}/logo.png`,
      ],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/collection/sertifikasi-kemnaker.jpeg`,
        `${SITE_URL}/collection/pembibitan-tim.jpeg`,
      ],
    },
  ];
}
