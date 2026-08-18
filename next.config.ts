import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow Three.js and other packages to be transpiled
  transpilePackages: ['three'],

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  // Image domains for external images (add as needed)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.bkgplatform.com',
      },
    ],
  },
};

export default nextConfig;
