import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proof, Audits & Compliance Status',
  description: 'Transparent status of verified corporate registrations, hosted PDFs, pending security audits, patent applications, and third-party custody agreements.',
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
