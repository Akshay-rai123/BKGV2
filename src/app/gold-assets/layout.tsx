import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Nevada Mine & Pipeline Concessions',
  description: 'Overview of the planned PSV Nevada cyanide-free pilot (100 TPD initial target) and separate pipeline concessions including the 2019 Caneca Mexico NI 43-101 report.',
};

export default function GoldAssetsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
