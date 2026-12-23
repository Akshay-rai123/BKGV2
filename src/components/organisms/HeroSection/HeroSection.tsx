'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import styles from './HeroSection.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import { useGoldPrice } from '@/lib/hooks/useGoldPrice';

const BKGPlatformBackground = dynamic(
  () => import('@/components/background/BKGPlatformBackground'),
  {
    ssr: false,
    loading: () => <div className={styles.scenePlaceholder} />,
  }
);

/* Single-source project metrics (pre-production stage, Dec 2026) */
const LIVE_METRICS = {
  goldPerToken: '0.0197g',
  pilotThroughput: '100 TPD Pilot',
  designGoal: '2,600 TPD Goal',
};

function useCountUp(target: number, durationMs = 1400, delayMs = 600, decimals = 2) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!target) return;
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

  const { goldSpot, nominalPrice, bkgPrice, backingPremiumPercent, isLoading } = useGoldPrice();

  const animatedBkgPrice = useCountUp(bkgPrice, 1000, 300, 2);
  const animatedGoldSpot = useCountUp(goldSpot || 0, 1400, 400, 2);
  const animatedNominalPrice = useCountUp(nominalPrice || 0, 1200, 500, 2);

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
          {/* ── Left Column: One Clear Promise ── */}
          <div className={styles.narrativeCol}>
            {/* Eyebrow Label */}
            <div className={styles.eyebrowRow}>
              <span className="badge badge-gold">Pre-Production · Seed Round Open</span>
              <span className={styles.eyebrowText}>Target: 0.0197g gold / BKG after first verified pour</span>
            </div>

            {/* Single-Promise Headline (S1) */}
            <h1 className={styles.headline}>
              Back the first cyanide-free gold mine in Nevada. <em>Your share is paid in gold.</em>
            </h1>

            {/* Plain-English Core Explanation (S2) */}
            <p className={styles.subhead}>
              Conventional gold mines use lethal cyanide and pollute groundwater. Bober Khan Gold (BKG) funds a water-free, cyanide-free Nevada operation.
              At <strong>$1.00 per token</strong> today, you buy a <strong>pre-production forward claim</strong> — not gold already in a vault.
              That is why the price sits below the spot value of 0.0197g of gold. Target 1:1 physical backing begins only after the first verified gold pour.
            </p>

            {/* Primary Action & Secondary Action */}
            <div className={styles.ctaRow}>
              <Link href="/presale" className="btn btn-primary btn-lg">
                Check eligibility &amp; buy BKG
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="#how-it-works" className={styles.secondaryLink}>
                Read the 5-step story <span className={styles.linkArrow}>→</span>
              </a>
            </div>

            {/* Compact Live Price Oracle Chip */}
            <div className={styles.priceOracleChip}>
              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>SEED PRICE</span>
                <div className={styles.priceDataCol}>
                  <span className={styles.priceValue}>${animatedBkgPrice.toFixed(2)}</span>
                  <span className={styles.priceTag}>Forward Claim</span>
                </div>
              </div>

              <div className={styles.priceDivider} aria-hidden="true" />

              {goldSpot ? (
                <>
                  <div className={styles.priceItem}>
                    <span className={styles.priceLabel}>GOLD SPOT (XAU)</span>
                    <div className={styles.priceDataCol}>
                      <span className={styles.priceValue}>
                        ${(animatedGoldSpot > 0 ? animatedGoldSpot : goldSpot).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/oz
                      </span>
                      <span className={styles.oracleStatus}>
                        <span className={styles.liveDot} /> Live Feed
                      </span>
                    </div>
                  </div>

                  <div className={styles.priceDivider} aria-hidden="true" />

                  <div className={styles.priceItem}>
                    <span className={styles.priceLabel}>POST-POUR TARGET (0.0197g)</span>
                    <div className={styles.priceDataCol}>
                      <span className={styles.priceValueGold}>
                        ${(animatedNominalPrice > 0 ? animatedNominalPrice : nominalPrice)?.toFixed(2)}
                      </span>
                      <span className={styles.priceTag}>
                        {backingPremiumPercent ? `Forward discount vs spot` : 'Spot reference value'}
                      </span>
                    </div>
                  </div>

                  <div className={styles.priceDivider} aria-hidden="true" />
                </>
              ) : isLoading ? (
                <>
                  <div className={styles.priceItem}>
                    <span className={styles.priceLabel}>GOLD SPOT (XAU)</span>
                    <div className={styles.priceDataCol}>
                      <span className={styles.priceValueLoading}>Syncing Feed...</span>
                      <span className={styles.priceTag}>Live Gold Price</span>
                    </div>
                  </div>

                  <div className={styles.priceDivider} aria-hidden="true" />
                </>
              ) : null}

              <div className={styles.priceItem}>
                <span className={styles.priceLabel}>BACKING STATUS</span>
                <div className={styles.priceDataCol}>
                  <span className={styles.priceRatio}>Pre-pour</span>
                  <span className={styles.priceTag}>Target 1:1 post-pour</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Plain-English Snapshot Cards ── */}
          <div className={styles.hudCol}>
            <div className={styles.hudGrid}>
              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(246, 217, 147, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>What You Own Today</span>
                  <span className="badge badge-gold">As of Dec 2026</span>
                </div>
                <p className={styles.hudDetail}>
                  A <strong>pre-production forward claim</strong> on future gold output — carrying mining, permitting, and timeline risk until the first verified pour.
                </p>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.2)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Nevada Mine Ramp</span>
                  <span className={styles.hudBadgeMono}>PSV Nevada</span>
                </div>
                <div className={styles.hudStatBig}>{LIVE_METRICS.pilotThroughput}</div>
                <div className={styles.hudMetaRow}>
                  <span className={styles.hudSub}>First target: Q2 2027 pilot</span>
                  <span className={styles.hudSub}>Long-term goal: {LIVE_METRICS.designGoal}</span>
                </div>
              </SpotlightCard>

              <SpotlightCard className={styles.hudCard} spotlightColor="rgba(211, 162, 78, 0.15)">
                <div className={styles.hudHeader}>
                  <span className={styles.hudTitle}>Planned Vault Custody</span>
                  <span className="badge badge-gold">3rd-Party Providers</span>
                </div>
                <p className={styles.hudDetail}>
                  Bullion storage is planned with <strong>Taurus Group (Switzerland)</strong> and <strong>Gambit Custody (Malaysia)</strong>.
                  Their licenses cover the custodians — not BKG itself.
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
