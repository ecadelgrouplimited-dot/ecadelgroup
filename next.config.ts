import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PAME AI is paused. Temporary on purpose: delete this line when it returns.
  redirects: async () => [
    { source: "/platforms/pame-ai", destination: "/platforms", permanent: false },
    // Short addresses for cards, posters and WhatsApp.
    { source: "/the-house", destination: "/platforms/the-house-hms", permanent: false },
    { source: "/hms", destination: "/platforms/the-house-hms", permanent: false },
  ],
  images: {
    remotePatterns: [],
    // WebP only: AVIF takes seconds to encode on first request, which is what
    // the first visitor to a photograph would wait for.
    formats: ["image/webp"],
  },
};

export default nextConfig;
