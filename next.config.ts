import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Legacy URLs from when ThinkBox lived inside the KayCorp website.
  async redirects() {
    return [
      { source: '/products/thinkbox', destination: '/', permanent: true },
      { source: '/products/thinkbox/pitchdeck', destination: '/pitchdeck', permanent: true },
      { source: '/thinkbox', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // ImpactLab: voice input (microphone) and photo capture (camera) on our own pages only.
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(self), camera=(self)' },
        ],
      },
    ];
  },
};

export default nextConfig;
