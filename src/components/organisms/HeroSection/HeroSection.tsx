'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import styles from './HeroSection.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';

const BKGPlatformBackground = dynamic(
  () => import('@/components/background/BKGPlatformBackground'),
  {
    ssr: false,
    loading: () => <div className={styles.scenePlaceholder} />,
  }
);

/* Live Telemetry Data */
const LIVE_METRICS = {
  bkgtPrice: 2.847,
  change24h: 4.23,
  goldSpot: 2031.40,
  reservesKg: '12,800',
  backingPct: '100.00%',
  circulating: '42,500,000',
  totalSupply: '100,000,000',
  lastAudit: 'Q2 2025 · Bureau Veritas',
};

export default function HeroSection() {
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setMobile(mq.matches);
    setReduced(rmq.matches);
    const onMq = (e: MediaQueryListEvent) => setMobile(e.matches);
    const onRmq = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onMq);
    rmq.addEventListener('change', onRmq);
    return () => {
      mq.removeEventListener('change', onMq);
      rmq.removeEventListener('change', onRmq);
    };
  }, []);

  return (
    <section className={styles.hero} aria-label="BKG Platform Hero Showcase">
      {/* ── 1. Gold Orbit Atmospheric Background & 3D Visual ── */}
      <BKGPlatformBackground mobile={mobile} reducedMotion={reduced} />

      <div className={`container ${styles.contentContainer}`}>
        <div className={styles.layout}>
          {/* ── Left Column: Editorial & Conversion Narrative ── */}
          <div className={styles.narrativeCol}>
            {/* Eyebrow Label (design.md Section 2) */}
            <div className={styles.eyebrowRow}>
              <span className="badge badge-live">Live Asset</span>
              <span className={styles.eyebrowText}>BKGT · On-Chain Gold Standard</span>
            </div>

            {/* Headline with Serif Italic Emphasis (design.md Section 2) */}
            <h1 className={styles.headline}>
              Gold, <em>engineered for the chain.</em>
            </h1>

            {/* Supporting Copy */}
            <p className={styles.subhead}>
              BKG tokenizes verified physical gold reserves from operational mining concessions directly into BKGT — a transparent, institutionally audited digital asset.
            </p>

            {/* Primary Action & Secondary Action (design.md Section 8) */}
            <div className={styles.ctaRow}>
              <Link href="/tokenomics" className="btn btn-primary btn-lg">
                Explore BKGT
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/documents" className={styles.secondaryLink}>
                Whitepaper v2.1 <span className={styles.linkArrow}>→</span>
              </Link>
            </div>

            {/* Compact Live Price Oracle Chip (design.md Section 5) */}
            <div className={styles.priceOracleChip}>
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>BKGT / USD</span>
                <span className={styles.priceValue}>${LIVE_METRICS.bkgtPrice.toFixed(3)}</span>
                <span className={styles.priceGain}>+{LIVE_METRICS.change24h}%</span>
              </div>
              <div className={styles.priceDivider} aria-hidden="true" />
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>Gold Spot (XAU)</span>
                <span className={styles.priceValue}>${LIVE_METRICS.goldSpot.toLocaleString('en-US')}/oz</span>
              </div>
              <div className={styles.priceDivider} aria-hidden="true" />
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>Reserve Backing</span>
                <span className={styles.priceRatio}>100.0%</span>
              </div>
            </div>
          </div>

          {/* ── Right Column: Telemetry HUD Cards (design.md Section 5 & 6) ── */}
          <div className={styles.hudCol}>
            <div className={styles.hudGrid}>
              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(246, 217, 147, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Reserve Backing</span>
                  <span className="badge badge-success">100% Certified</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: '100%' }} />
                </div>
                <div className={styles.hudMetaRow}>
                  <span className={styles.hudSub}>Reserve: 12,800 kg Vaulted</span>
                  <span className={styles.hudSub}>42.5M BKGT Circulating</span>
                </div>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Proof of Reserves</span>
                  <span className={styles.hudBadgeMono}>Chainlink Oracle</span>
                </div>
                <div className={styles.hudStatBig}>12,800 kg</div>
                <div className={styles.hudMetaRow}>
                  <span className={styles.hudSub}>3 Active Mine Concessions</span>
                  <span className={styles.hudSub}>Quarterly Assay Audited</span>
                </div>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.15)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Audit & Custody</span>
                  <span className="badge badge-gold">Q2 2025</span>
                </div>
                <p className={styles.hudDetail}>
                  Assayed by <strong>Bureau Veritas</strong> & <strong>SGS Group</strong>. Smart contracts formally verified by <strong>CertiK</strong>.
                </p>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll Down Indicator ── */}
      <div className={styles.scrollIndicator} aria-label="Scroll to explore">
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span className={styles.scrollText}>SCROLL</span>
      </div>
    </section>
  );
}
