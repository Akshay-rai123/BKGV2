import type { Metadata } from 'next';
import '@/styles/globals.css';
import SmoothScroll from '@/lib/motion/SmoothScroll';
import CustomCursor from '@/lib/motion/CustomCursor';
import BackgroundAurora from '@/lib/motion/BackgroundAurora';

export const metadata: Metadata = {
  title: {
    default: 'BKG — Gold-Backed Digital Asset Platform',
    template: '%s | BKG',
  },
  description:
    'BKG bridges institutional gold mining with blockchain technology. The BKGT token is fully backed by real, audited gold reserves.',
  keywords: [
    'BKGT',
    'gold-backed token',
    'digital asset',
    'BKG',
    'gold mining',
    'blockchain',
    'tokenization',
    'proof of reserves',
    'real world assets',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bkgplatform.com',
    siteName: 'BKG',
    title: 'BKG — Gold-Backed Digital Asset Platform',
    description:
      'Real-world gold assets, engineered into a transparent digital asset ecosystem.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BKG Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BKG — Gold-Backed Digital Asset Platform',
    description: 'Real-world gold assets, engineered into a transparent digital asset ecosystem.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://bkgplatform.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <BackgroundAurora />
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
