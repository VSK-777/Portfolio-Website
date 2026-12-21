import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: __dirname,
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
