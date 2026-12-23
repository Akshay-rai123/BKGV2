import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Suppress Next.js fingerprinting header
  poweredByHeader: false,

  // Allow Three.js and other packages to be transpiled
  transpilePackages: ['three'],

  // Hardened security headers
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
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin',
          },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), payment=(), usb=(), screen-wake-lock=(), accelerometer=(), gyroscope=(), magnetometer=()',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline' ${process.env.NODE_ENV !== 'production' ? "'unsafe-eval'" : ''} 'wasm-unsafe-eval'`.replace(/\s+/g, ' '),
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https://assets.bkgplatform.com https://assets.coingecko.com https://raw.githubusercontent.com https://token-icons.s3.amazonaws.com",
              "connect-src 'self' https://assets.bkgplatform.com https://api.coingecko.com https://eth.llamarpc.com https://bsc-dataseed.binance.org https://api.avax.network https://rpc.walletconnect.com wss://relay.walletconnect.com https://registry.walletconnect.com https://api.web3modal.com wss://www.walletlink.org https://keys.coinbase.com https://*.coinbase.com",
              "frame-src 'self' https://keys.coinbase.com https://verify.walletconnect.org https://verify.walletconnect.com",
              "frame-ancestors 'none'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },

  // Image domains for external images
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
