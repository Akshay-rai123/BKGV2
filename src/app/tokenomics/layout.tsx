import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tokenomics & Vesting',
  description: 'Canonical 4.0B BKG supply allocation, vesting cliffs, Mudarabah profit-share structure, and illustrative comparisons.',
};

export default function TokenomicsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
