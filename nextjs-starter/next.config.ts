import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/atv-tours-west-yellowstone',
        destination: '/west-yellowstone-atv-tours',
        permanent: true,
      },
      {
        source: '/guided-vs-rental',
        destination: '/rental-vs-guided',
        permanent: true,
      },
      {
        source: '/guided-vs-rental-atv',
        destination: '/rental-vs-guided',
        permanent: true,
      },
      {
        source: '/intel/atv-cheat-code',
        destination: '/intel/avoid-crowds-yellowstone',
        permanent: true,
      },
      {
        source: '/intel/private-vs-group-atv-tour-yellowstone',
        destination: '/rental-vs-guided',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
