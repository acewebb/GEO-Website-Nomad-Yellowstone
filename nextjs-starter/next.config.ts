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
      // Keyword cannibalization consolidations (301 to strongest canonical pillars)
      {
        source: '/intel/atv-tours-vs-atv-rentals-near-yellowstone',
        destination: '/rental-vs-guided',
        permanent: true,
      },
      {
        source: '/intel/guided-atv-tour-vs-rental',
        destination: '/rental-vs-guided',
        permanent: true,
      },
      {
        source: '/intel/guided-atv-tour-vs-self-guided-rental',
        destination: '/rental-vs-guided',
        permanent: true,
      },
      {
        source: '/intel/three-day-yellowstone-itinerary',
        destination: '/intel/best-yellowstone-itinerary-3-days',
        permanent: true,
      },
      {
        source: '/intel/west-yellowstone-vs-island-park',
        destination: '/intel/west-yellowstone-vs-island-park-home-base',
        permanent: true,
      },
      {
        source: '/intel/best-time-to-visit-yellowstone',
        destination: '/intel/best-time-visit-yellowstone-outdoor-activities',
        permanent: true,
      },
      {
        source: '/intel/corporate-retreats-yellowstone',
        destination: '/intel/corporate-team-building-west-yellowstone',
        permanent: true,
      },
      {
        source: '/intel/island-park-idaho-what-to-know',
        destination: '/intel/island-park-idaho-guide',
        permanent: true,
      },
      {
        source: '/intel/things-to-do-island-park-summer',
        destination: '/things-to-do-island-park',
        permanent: true,
      },
      {
        source: '/intel/best-things-to-do-near-west-yellowstone',
        destination: '/intel/things-to-do-west-yellowstone',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
