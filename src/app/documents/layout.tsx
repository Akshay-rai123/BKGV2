import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Public Document Vault',
  description: 'Publicly accessible registry of Bober Khan Gold documents — no login required. Download the 3-page Whitepaper v2.1 Executive Summary PDF.',
};

export default function DocumentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
