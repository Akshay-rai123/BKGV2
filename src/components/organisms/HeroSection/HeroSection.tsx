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
  bkgPrice: 2.847,
  change24h: 4.23,
  goldSpot: 4400.00,
  inSituValue: '$523.95B',
  goldPurity: '99.99%',
  recoveryRate: '88–94%',
  circulating: '42,500,000',
  totalSupply: '100,000,000',
  nevadaThroughput: '100 → 2,600 TPD',
  patentStatus: 'US Patent Pending · 16 Claims',
};

function useCountUp(target: number, durationMs = 1400, delayMs = 600, decimals = 2) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    let start: number | null = null;
    let raf = 0;
    const timeout = setTimeout(() => {
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / durationMs, 1);
        // Easing: cubic-bezier out
        const ease = 1 - Math.pow(1 - progress, 3);
        setVal(Number((target * ease).toFixed(decimals)));

        if (progress < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setVal(target);
        }
      };
      raf = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [target, durationMs, delayMs, decimals]);

  return val;
}

export default function HeroSection() {
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);

  const animatedBkgPrice = useCountUp(LIVE_METRICS.bkgPrice, 1200, 700, 3);
  const animatedChange = useCountUp(LIVE_METRICS.change24h, 1000, 800, 2);
  const animatedGoldSpot = useCountUp(LIVE_METRICS.goldSpot, 1400, 600, 0);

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
            {/* Eyebrow Label */}
            <div className={styles.eyebrowRow}>
              <span className="badge badge-live">3Zero EcoMining™</span>
              <span className={styles.eyebrowText}>Zero Water · Zero Cyanide · Zero Waste</span>
            </div>

            {/* Headline with Serif Italic Emphasis */}
            <h1 className={styles.headline}>
               Sovereign Gold, <em>engineered for the chain.</em>
            </h1>

            {/* Supporting Copy */}
            <p className={styles.subhead}>
              Bober Khan Wealth Holdings and BKW Tech deploy the proprietary Total Integrated Recovery System (TIRS) across PSV Nevada and global concessions — tokenizing 99.99% pure gold with zero water and zero cyanide.
            </p>

            {/* Primary Action & Secondary Action */}
            <div className={styles.ctaRow}>
              <Link href="/tokenomics" className="btn btn-primary btn-lg">
                Explore BKG
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/documents" className={styles.secondaryLink}>
                3Zero Tech Explainer <span className={styles.linkArrow}>→</span>
              </Link>
            </div>

            {/* Compact Live Price Oracle Chip */}
            <div className={styles.priceOracleChip}>
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>BKG / USD</span>
                <span className={styles.priceValue}>${animatedBkgPrice.toFixed(3)}</span>
                <span className={styles.priceGain}>+{animatedChange.toFixed(2)}%</span>
              </div>
              <div className={styles.priceDivider} aria-hidden="true" />
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>Gold Spot (XAU)</span>
                <span className={styles.priceValue}>${animatedGoldSpot.toLocaleString('en-US')}/oz</span>
              </div>
              <div className={styles.priceDivider} aria-hidden="true" />
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>Gold Purity</span>
                <span className={styles.priceRatio}>{LIVE_METRICS.goldPurity}</span>
              </div>
            </div>
          </div>

          {/* ── Right Column: Telemetry HUD Cards ── */}
          <div className={styles.hudCol}>
            <div className={styles.hudGrid}>
              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(246, 217, 147, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>3Zero Green Mining</span>
                  <span className="badge badge-success">0L Water · 0 Cyanide</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: '100%' }} />
                </div>
                <div className={styles.hudMetaRow}>
                  <span className={styles.hudSub}>Refractory Recovery: 88–94%</span>
                  <span className={styles.hudSub}>Tailings: 100% Sulbet (77 MPa)</span>
                </div>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>PSV Nevada Platform</span>
                  <span className={styles.hudBadgeMono}>{LIVE_METRICS.nevadaThroughput}</span>
                </div>
                <div className={styles.hudStatBig}>{LIVE_METRICS.inSituValue}</div>
                <div className={styles.hudMetaRow}>
                  <span className={styles.hudSub}>Vander & Lincoln 1 Mines</span>
                  <span className={styles.hudSub}>Newcastle Inferred Asset Base</span>
                </div>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.15)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Proprietary IP & Moat</span>
                  <span className="badge badge-gold">US Patent Filed</span>
                </div>
                <p className={styles.hudDetail}>
                  Integrated <strong>EDMSU + PCE + Sulbet + Digital Twin</strong> with 16 novel claims. Validated at <strong>KGHM Polska Miedź</strong> and <strong>ENAMI Chile</strong>.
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
