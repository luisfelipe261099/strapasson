import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All product photography is bundled in /public, so no remote image
  // patterns are required. next/image still optimizes them (AVIF/WebP).
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
