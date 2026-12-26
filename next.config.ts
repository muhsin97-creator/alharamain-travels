import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send the styles inside the page itself, so nothing has to wait for a second download before it appears
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/discover", destination: "/discover/makkah", permanent: false },
      // The Ramadan group moved to 2028; keep old links and search results working
      { source: "/umrah/ramadan-umrah-2027", destination: "/umrah/ramadan-umrah-2028", permanent: true },
    ];
  },
};

export default nextConfig;
