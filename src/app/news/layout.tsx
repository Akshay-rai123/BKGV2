import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Company Announcements',
  description: 'Chronological self-published company announcements and technical archive notes for Bober Khan Gold (BKG).',
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
