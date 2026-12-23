'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './TokenomicsSnapshot.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { TOKEN_ALLOCATIONS, TOKEN } from '@/lib/data/siteTruth';

const ALLOCATIONS = TOKEN_ALLOCATIONS;

export default function TokenomicsSnapshot() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeAlloc = ALLOCATIONS[activeIdx];

  // Build conic-gradient segments
  let cumulative = 0;
  const conicParts = ALLOCATIONS.map((a, i) => {
    const start = cumulative;
    cumulative += a.pct;
    return `${a.color} ${start}% ${cumulative}%`;
  }).join(', ');

  return (
    <section className={`section ${styles.section}`} id="tokenomics" aria-labelledby="tokenomics-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.headerBlock}>
            <p className={styles.sectionLabel}>TOKENOMICS · SINGLE SOURCE OF TRUTH</p>
            <h2 id="tokenomics-heading">
              BKG <span className="text-gold">Token Distribution</span>
            </h2>
            <p className={styles.lead}>
              Fixed cap of <strong>{TOKEN.totalSupplyFormatted}</strong>, matching our Whitepaper v2.1 executive summary. Each token targets <strong>{TOKEN.goldGramsPerToken}g of physical gold</strong> after the first verified pour.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.layout}>
          {/* ── Left: Interactive Donut Visualizer ── */}
          <ScrollReveal direction="right" delay={100}>
            <SpotlightCard className={styles.donutCard} spotlightColor="rgba(200, 151, 58, 0.2)">
              <div className={styles.chartWrap}>
                <div
                  className={styles.donut}
                  style={{ background: `conic-gradient(${conicParts})` }}
                  aria-hidden="true"
                />
                <div className={styles.donutHole}>
                  <span className={styles.donutBadge}>{activeAlloc.pct}%</span>
                  <span className={styles.donutLabel}>{activeAlloc.label}</span>
                  <span className={styles.donutSub}>{activeAlloc.tokens} BKG</span>
                </div>
              </div>

              {/* Dynamic Inspector Box */}
              <div className={styles.inspectorBox}>
                <div className={styles.inspectorHeader}>
                  <div className={styles.inspectorDot} style={{ background: activeAlloc.color }} />
                  <span className={styles.inspectorTitle}>{activeAlloc.label}</span>
                  <span className={styles.inspectorPct}>{activeAlloc.pct}% Allocation</span>
                </div>
                <p className={styles.inspectorVesting}>{activeAlloc.vesting}</p>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* ── Right: Legend & Allocation Bars ── */}
          <ScrollReveal direction="left" delay={200}>
            <div className={styles.infoCol}>
              <ul className={styles.legend} role="list">
                {ALLOCATIONS.map((a, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <li
                      key={a.id}
                      className={`${styles.legendItem} ${isActive ? styles.legendItemActive : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className={styles.legendTop}>
                        <div className={styles.legendLabelBlock}>
                          <span className={styles.legendDot} style={{ background: a.color }} />
                          <span className={styles.legendLabel}>{a.label}</span>
                        </div>
                        <div className={styles.legendMetrics}>
                          <span className={styles.legendTokens}>{a.tokens} BKG</span>
                          <span className={styles.legendPct}>{a.pct}%</span>
                        </div>
                      </div>

                      <div className={styles.legendBar}>
                        <div
                          className={styles.legendBarFill}
                          style={{
                            width: `${a.pct}%`,
                            background: a.color,
                            boxShadow: isActive ? `0 0 12px ${a.color}` : 'none',
                          }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.actionRow}>
                <Link href="/tokenomics" className="btn btn-primary btn-lg">
                  Full Tokenomics & Vesting Schedule
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link href="/certifications" className="btn btn-outline btn-lg">
                  Audit &amp; Proof Status
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
