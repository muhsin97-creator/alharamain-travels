import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The Ramadan group moved to 2028; keep old links and search results working
      { source: "/umrah/ramadan-umrah-2027", destination: "/umrah/ramadan-umrah-2028", permanent: true },
    ];
  },
};

export default nextConfig;
