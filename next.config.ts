import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send the styles inside the page itself, so nothing has to wait for a second download before it appears
  experimental: { inlineCss: true },
  // Written into the pages and the scripts alike at build time, so both start from the same year (see ui/this-year)
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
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
