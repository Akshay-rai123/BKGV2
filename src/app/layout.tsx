import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import SmoothScroll from '@/lib/motion/SmoothScroll';
import CustomCursor from '@/lib/motion/CustomCursor';
import BackgroundAurora from '@/lib/motion/BackgroundAurora';
import { ThemeProvider } from '@/lib/theme/ThemeProvider';
import Web3Provider from '@/components/providers/Web3Provider';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: 'Bober Khan Gold (BKG) — Cyanide-Free Nevada Gold Mining',
    template: '%s | Bober Khan Gold (BKG)',
  },
  description:
    'Back a cyanide-free, water-free gold mining project in Nevada. Each BKG token represents a pre-production forward claim targeting 0.0197g of gold after first verified pour.',
  keywords: [
    'Bober Khan Gold',
    'BKG',
    'cyanide-free gold mining',
    'Nevada gold mine',
    '3Zero EcoMining',
    'gold forward claim',
    'tokenized gold',
    'Shariah compliant gold',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bkgwealth.com',
    siteName: 'Bober Khan Gold (BKG)',
    title: 'Bober Khan Gold (BKG) — Cyanide-Free Nevada Gold Mining',
    description:
      'Back the first cyanide-free gold mine in Nevada. Pre-production forward claim targeting 0.0197g of gold per BKG token after first verified pour.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bober Khan Gold (BKG) — Cyanide-Free Nevada Gold Mining',
    description:
      'Back the first cyanide-free gold mine in Nevada. Pre-production forward claim targeting 0.0197g of gold per BKG token after first verified pour.',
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
  metadataBase: new URL('https://bkgwealth.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('bkg-theme');
                  var theme = stored || 'dark';
                  if (theme === 'system') {
                    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.classList.remove('theme-dark', 'theme-light');
                  document.documentElement.classList.add('theme-' + theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Web3Provider>
            <a href="#main-content" className="skip-to-content">
              Skip to content
            </a>
            <BackgroundAurora />
            <CustomCursor />
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
