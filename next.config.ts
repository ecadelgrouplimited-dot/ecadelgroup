import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    // WebP only: AVIF takes seconds to encode on first request, which is what
    // the first visitor to a photograph would wait for.
    formats: ["image/webp"],
  },
};

export default nextConfig;
