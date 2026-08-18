import type { Metadata } from 'next';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import HeroSection from '@/components/organisms/HeroSection/HeroSection';
import StatsBar from '@/components/organisms/StatsBar/StatsBar';
import NarrativeSection from '@/components/organisms/NarrativeSection/NarrativeSection';
import TokenomicsSnapshot from '@/components/organisms/TokenomicsSnapshot/TokenomicsSnapshot';
import RoadmapTeaser from '@/components/organisms/RoadmapTeaser/RoadmapTeaser';
import TeamTeaser from '@/components/organisms/TeamTeaser/TeamTeaser';
import NewsTeaser from '@/components/organisms/NewsTeaser/NewsTeaser';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';

export const metadata: Metadata = {
  title: 'BKG — Sovereign Gold-Backed Digital Asset Standard',
  description:
    'Institutional gold mining operations tokenized into an on-chain, 100% audited digital asset. Explore BKGT reserves, tokenomics, and live backing ratios.',
};

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <HeroSection />
        <StatsBar />
        <NarrativeSection />
        <TokenomicsSnapshot />
        <RoadmapTeaser />
        <TeamTeaser />
        <NewsTeaser />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
