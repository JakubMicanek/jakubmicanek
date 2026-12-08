import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Root layout is under app/[lang]; needed for a 404 on unmatched URLs.
    globalNotFound: true,
  },
};

export default nextConfig;
