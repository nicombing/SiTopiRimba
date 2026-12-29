import type { NextConfig } from "next";

const NOINDEX_HEADER = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/portal/:path*", headers: NOINDEX_HEADER },
      { source: "/admin/:path*", headers: NOINDEX_HEADER },
      { source: "/marketing/:path*", headers: NOINDEX_HEADER },
      { source: "/brand-interview/:path*", headers: NOINDEX_HEADER },
      { source: "/auth/:path*", headers: NOINDEX_HEADER },
      { source: "/api/:path*", headers: NOINDEX_HEADER },
      {
        source: "/:path*",
        has: [{ type: "host", value: "sitopirimba.vercel.app" }],
        headers: NOINDEX_HEADER,
      },
    ];
  },
};

export default nextConfig;
