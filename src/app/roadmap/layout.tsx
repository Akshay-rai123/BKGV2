import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dated Roadmap',
  description: 'Single dated timeline from prior industrial extraction tests through Seed Round, scheduled audits, first Nevada pour, TGE, and 2030 target redemption.',
};

export default function RoadmapLayout({ children }: { children: React.ReactNode }) {
  return children;
}
