import type { Metadata } from 'next';
import '@/styles/globals.css';
import SmoothScroll from '@/lib/motion/SmoothScroll';
import CustomCursor from '@/lib/motion/CustomCursor';
import BackgroundAurora from '@/lib/motion/BackgroundAurora';
import { ThemeProvider } from '@/lib/theme/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'BKG — 3Zero EcoMining™ Sovereign Gold Platform',
    template: '%s | BKG',
  },
  description:
    'Bober Khan Wealth Holdings & BKW Tech deploy the 3Zero EcoMining™ closed-loop technology stack (Zero Water, Zero Cyanide, Zero Waste) across PSV Nevada — tokenizing 99.99% pure gold on-chain.',
  keywords: [
    'BKG',
    '3Zero EcoMining',
    'PSV Nevada',
    'Zero Water',
    'Zero Cyanide',
    'Zero Waste',
    'TIRS',
    'EDMSU',
    'PCE',
    'Sulbet',
    'Digital Twin',
    'Gold Tokenization',
    'On-Chain NSR',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bkgplatform.com',
    siteName: 'BKG Platform',
    title: 'BKG — 3Zero EcoMining™ Sovereign Gold Platform',
    description:
      '3Zero EcoMining closed-loop technology stack tokenizing 99.99% pure gold with zero water and zero cyanide.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BKG Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BKG — 3Zero EcoMining™ Sovereign Gold Platform',
    description: '3Zero EcoMining closed-loop technology stack tokenizing 99.99% pure gold with zero water and zero cyanide.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://bkgplatform.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('bkg-theme');
                  var theme = stored;
                  if (!theme || theme === 'system') {
                    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.classList.add('theme-' + theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>
          <BackgroundAurora />
          <CustomCursor />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
