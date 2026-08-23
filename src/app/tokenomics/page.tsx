'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const ALLOCATIONS = [
  { label: 'Public Sale & Liquidity', pct: 40, tokens: '40,000,000', color: '#C8973A', vesting: 'Immediate unlock at TGE. Public liquidity pools on decentralized exchanges.' },
  { label: 'Reserve Fund Vaulting', pct: 20, tokens: '20,000,000', color: '#E8B84B', vesting: '24-month multi-sig locked treasury reserve backing for physical gold expansion.' },
  { label: 'Core Team & Advisors', pct: 15, tokens: '15,000,000', color: '#8C6826', vesting: '36-month linear vesting with a 12-month cliff from initial launch.' },
  { label: 'Ecosystem & Mining Expansion', pct: 15, tokens: '15,000,000', color: '#10B981', vesting: '18-month gradual quarterly release for geological exploration and mine acquisitions.' },
  { label: 'Strategic Institutional Partners', pct: 10, tokens: '10,000,000', color: '#F5D98A', vesting: '12-month lock followed by 12-month linear vesting schedule.' },
];

interface TokenFact {
  label: string;
  value: string;
  mono?: boolean;
}

const TOKEN_FACTS: TokenFact[] = [
  { label: 'Token Name', value: 'BKG Sovereign Gold Token' },
  { label: 'Ticker Symbol', value: 'BKG' },
  { label: 'Asset Backing', value: '3Zero EcoMining™ (Vander & Lincoln 1 Mines)' },
  { label: 'Gold Purity Standard', value: '99.99% ASTM B562 Grade 1' },
  { label: 'Total Supply Cap', value: '100,000,000 BKG (Fixed Cap)' },
  { label: 'On-Chain NSR Protocol', value: 'Digital Twin Telemetry (WO2015/142160)', mono: true },
  { label: 'Operational Scaling', value: '100 → 2,600 TPD (Model v3.0d)' },
  { label: 'Secondary Revenue', value: 'Sulbet 77 MPa Polymer Concrete Sales' },
  { label: 'Deflationary Model', value: 'On-Chain Net Smelter Return (NSR) Buyback' },
];

export default function TokenomicsPage() {
  const [selectedAlloc, setSelectedAlloc] = useState<number>(0);
  const [burnSimQuarter, setBurnSimQuarter] = useState<number>(4);

  const handleQuarterChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setBurnSimQuarter(Math.max(1, Math.min(12, num)));
  };

  const handleSelectAlloc = (idx: number) => {
    if (idx >= 0 && idx < ALLOCATIONS.length) {
      setSelectedAlloc(idx);
    }
  };

  // Conic gradient calculation
  let cumulative = 0;
  const conicParts = ALLOCATIONS.map((a) => {
    const start = cumulative;
    cumulative += a.pct;
    return `${a.color} ${start}% ${cumulative}%`;
  }).join(', ');

  // Simulated burn calculation (2.34M burned to date + ~500k per quarter)
  const baseBurn = 2340000;
  const simulatedBurn = baseBurn + burnSimQuarter * 550000;
  const remainingSupply = 100000000 - simulatedBurn;
  const goldPerTokenIncrease = (((100000000 / remainingSupply) - 1) * 100).toFixed(2);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// ON-CHAIN NSR & REVENUE ARCHITECTURE</p>
              <h1>BKG <span className="text-gold">Tokenomics</span></h1>
              <p className={styles.headerSub}>
                A transparent, mathematically auditable distribution model backed by PSV Nevada commercial bullion production,
                on-chain Net Smelter Return (NSR) royalties, and secondary Sulbet construction revenues.
              </p>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Distribution Chart + Interactive Breakdown ── */}
        <section className="section" aria-labelledby="distribution-heading">
          <div className="container">
            <div className={styles.chartLayout}>
              {/* Left: Visual Donut Chart */}
              <ScrollReveal direction="right">
                <SpotlightCard className={styles.donutCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                  <div className={styles.chartWrap} aria-label="Token distribution chart">
                    <div className={styles.donut} style={{ background: `conic-gradient(${conicParts})` }} />
                    <div className={styles.donutCenter}>
                      <span className={styles.donutNum}>100M</span>
                      <span className={styles.donutSub}>Total Cap</span>
                    </div>
                  </div>

                  <div className={styles.donutDetailBox}>
                    <div className={styles.detailTitleRow}>
                      <span className={styles.detailDot} style={{ background: ALLOCATIONS[selectedAlloc].color }} />
                      <span className={styles.detailName}>{ALLOCATIONS[selectedAlloc].label}</span>
                      <span className={styles.detailPct}>{ALLOCATIONS[selectedAlloc].pct}%</span>
                    </div>
                    <p className={styles.detailVesting}>{ALLOCATIONS[selectedAlloc].vesting}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              {/* Right: Interactive Allocation List */}
              <ScrollReveal direction="left" delay={150}>
                <div className={styles.allocations}>
                  <h2 id="distribution-heading" className={styles.sectionTitle}>
                    Supply Allocations & Vesting
                  </h2>

                  <div className={styles.allocationList}>
                    {ALLOCATIONS.map((a, idx) => (
                      <SpotlightCard
                        key={a.label}
                        className={`${styles.allocationRow} ${selectedAlloc === idx ? styles.allocationActive : ''}`}
                        spotlightColor={a.color}
                        onClick={() => handleSelectAlloc(idx)}
                      >
                        <div className={styles.allocationHeader}>
                          <div className={styles.labelBlock}>
                            <div className={styles.dot} style={{ background: a.color }} />
                            <span className={styles.allocationLabel}>{a.label}</span>
                          </div>
                          <div className={styles.metricBlock}>
                            <span className={styles.allocationTokens}>{a.tokens} BKG</span>
                            <span className={styles.allocationPct}>{a.pct}%</span>
                          </div>
                        </div>

                        <div className={styles.allocationBar}>
                          <div className={styles.allocationFill} style={{ width: `${a.pct}%`, background: a.color }} />
                        </div>

                        <p className={styles.vestingNote}>{a.vesting}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── Token Facts Grid ── */}
        <section className={`section ${styles.factsSection}`} aria-labelledby="facts-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="facts-heading" className={styles.sectionTitle}>Token Architecture Specifications</h2>
              <div className={styles.factsGrid}>
                {TOKEN_FACTS.map((f, i) => (
                  <ScrollReveal key={f.label} delay={i * 60} direction="up">
                    <SpotlightCard className={styles.factCard} spotlightColor="rgba(200, 151, 58, 0.15)">
                      <span className={styles.factLabel}>{f.label}</span>
                      <span className={f.mono ? styles.factValueMono : styles.factValue}>{f.value}</span>
                    </SpotlightCard>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Deflationary Burn Simulator ── */}
        <section className={`section ${styles.burnSection}`} aria-labelledby="burn-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.burnLayout}>
                <div className={styles.burnInfo}>
                  <p className="section-label">// ON-CHAIN NSR VALUE ACCRUAL</p>
                  <h2 id="burn-heading">Quarterly <span className="text-gold">NSR Deflationary Burn</span></h2>
                  <p className={styles.burnLead}>
                    BKG smart contracts execute automated buybacks and permanent on-chain burns funded by real-time Net Smelter Returns (NSR)
                    and secondary Sulbet building material revenue.
                  </p>
                  <p className={styles.burnSub}>
                    As PSV Nevada throughput scales from 100 TPD to 2,600 TPD generating $295.4M Year 2 EBITDA,
                    buyback volume accelerates while locked bullion backing compounds per remaining circulating token.
                  </p>
                </div>

                <SpotlightCard className={styles.burnSimCard} spotlightColor="rgba(232, 184, 75, 0.22)">
                  <div className={styles.burnSimHeader}>
                    <span className="badge badge-gold">Burn Horizon Simulator</span>
                    <span className={styles.burnSimSub}>+{burnSimQuarter} Quarters Forward</span>
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="12"
                    value={burnSimQuarter}
                    onChange={(e) => handleQuarterChange(Number(e.target.value))}
                    className={styles.rangeInput}
                    aria-label="Quarterly Burn Horizon Simulator"
                  />

                  <div className={styles.burnMetricsGrid}>
                    <div className={styles.burnMetricItem}>
                      <span className={styles.burnMetricLabel}>Estimated Total Burned</span>
                      <span className={styles.burnMetricVal}>{simulatedBurn.toLocaleString('en-US')} BKG</span>
                    </div>
                    <div className={styles.burnMetricItem}>
                      <span className={styles.burnMetricLabel}>Remaining Supply</span>
                      <span className={styles.burnMetricVal}>{remainingSupply.toLocaleString('en-US')} BKG</span>
                    </div>
                    <div className={styles.burnMetricItem} style={{ gridColumn: 'span 2' }}>
                      <span className={styles.burnMetricLabel}>Gold Backing Increase Per Token</span>
                      <span className={styles.burnMetricValGold}>+{goldPerTokenIncrease}% Gold / Token</span>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
