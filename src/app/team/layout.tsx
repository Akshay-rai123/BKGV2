import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Team & Operating Partners',
  description: 'Named individuals behind Bober Khan Gold (BKG), separated clearly from operating companies, licensors, and planned third-party custodians.',
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
