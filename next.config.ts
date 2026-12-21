import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [50, 75],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      {
        source: '/api/assets/:path*',
        destination: '/portfolio-assets/:path*',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
