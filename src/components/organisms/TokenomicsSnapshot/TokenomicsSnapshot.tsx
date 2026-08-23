'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './TokenomicsSnapshot.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const ALLOCATIONS = [
  { id: 'presale', label: 'Pre-Sale & Institutional Allocation', pct: 35, tokens: '1,400,000,000', color: '#C9A35A', vesting: 'Multi-tier presale with 10–20% TGE unlock & linear vesting' },
  { id: 'reserve', label: 'Gold Bullion Reserve Vaulting', pct: 25, tokens: '1,000,000,000', color: '#DFBE7D', vesting: 'Secured under Taurus FINMA (Geneva) and Gambit SC Malaysia' },
  { id: 'mudarabah', label: 'Mudarabah Liquidity & Yield Pool', pct: 15, tokens: '600,000,000', color: '#10B981', vesting: '1–25% operational profit-sharing yield to token holders' },
  { id: 'concessions', label: 'Multi-Mine Concessions Pipeline', pct: 15, tokens: '600,000,000', color: '#8C6E33', vesting: 'Gradual expansion across Nevada, Madagascar, and Romania' },
  { id: 'team', label: 'Core Team & Governance', pct: 10, tokens: '400,000,000', color: '#E5D1AA', vesting: '36-month linear vesting with 12-month initial cliff' },
];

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
            <p className={styles.sectionLabel}>// 02 · ON-CHAIN TOKENOMICS & MUDARABAH</p>
            <h2 id="tokenomics-heading">
              BKG <span className="text-gold">Token Distribution</span>
            </h2>
            <p className={styles.lead}>
              BKG is an institutional sovereign gold token carrying a fixed entitlement of <strong>0.0197g pure gold per token</strong>.
              Fixed 4.0B total supply with 1–25% Mudarabah profit-sharing yield, MRHB Shariah certification, and dual-custody vaulting.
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
                <Link href="/documents" className="btn btn-outline btn-lg">
                  Smart Contract Audit
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
