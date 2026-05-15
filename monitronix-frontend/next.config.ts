import type { NextConfig } from "next";
import dns from "dns";

// Force IPv4 first to avoid 'Failed to fetch' issues on some Windows environments
dns.setDefaultResultOrder("ipv4first");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: 'http://localhost:8080/api/:path*',
      },
    ];
  },
  images: {
    domains: ['localhost'],
  },
};

export default nextConfig;
