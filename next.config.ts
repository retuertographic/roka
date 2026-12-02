import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

/*
 * STATIC_EXPORT=1 genera un sitio estático en ./out (GitHub Pages).
 * NEXT_PUBLIC_BASE_PATH fija la subruta desde la que se sirve (p. ej. "/roka").
 * Sin ellas se compila como servidor Node standalone (Vercel / Docker).
 */
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const staticConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_STATIC_EXPORT: "1" },
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
};

const serverConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    // AVIF primero (≈30–50 % menos que JPEG), WebP como respaldo.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:dir(trabajos|clientes)/:file+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default staticExport ? staticConfig : serverConfig;
