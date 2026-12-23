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
  title: 'Bober Khan Gold (BKG) — Cyanide-Free Nevada Gold Mining',
  description:
    'Back the first cyanide-free, water-free gold mine in Nevada. Each BKG token is a pre-production forward claim targeting 0.0197g of gold after the first verified pour.',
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
