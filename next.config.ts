import type { NextConfig } from "next";

const DAY = 60 * 60 * 24;
const MONTH = DAY * 30;
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats for smaller payloads / better LCP
    formats: ["image/avif", "image/webp"],
    // 90 is used by the hero portrait; 75 stays the default for everything else
    qualities: [75, 90],
    // In dev, don't hold optimized variants so swapped images show immediately.
    // In production, cache ~30 days to avoid re-optimizing rarely-changing assets.
    minimumCacheTTL: isProd ? MONTH : 0,
  },

  // Don't ship source maps to the client in production
  productionBrowserSourceMaps: false,

  async headers() {
    // Development: never cache /images so edits/swaps appear right away
    if (!isProd) {
      return [
        {
          source: "/images/:path*",
          headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
        },
      ];
    }

    // Production: long-lived caching for static assets in /public
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${MONTH}, stale-while-revalidate=${DAY}`,
          },
        ],
      },
      {
        source: "/:file(og.png|icon.png|favicon.ico|manifest.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${DAY}, stale-while-revalidate=${DAY * 7}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
