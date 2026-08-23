'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const ALLOCATIONS = [
  { label: 'Public Sale & Market Liquidity', pct: 40, tokens: '1,600,000,000', color: '#C8973A', vesting: 'Multi-tier presale & market liquidity pools. Immediate unlock at TGE for active circulation.' },
  { label: 'Reserve Fund Bullion Vaulting', pct: 20, tokens: '800,000,000', color: '#E8B84B', vesting: '24-month multi-sig locked physical bullion reserve under Taurus (FINMA) & Gambit (SC Malaysia).' },
  { label: 'Core Team & Strategic Advisors', pct: 15, tokens: '600,000,000', color: '#F5D98A', vesting: '36-month linear vesting with a strict 12-month initial cliff from token genesis.' },
  { label: 'Ecosystem & Mining Expansion', pct: 15, tokens: '600,000,000', color: '#8C6826', vesting: '18-month quarterly release for multi-concession scaling across Nevada, Mexico, and Madagascar.' },
  { label: 'Strategic Institutional Partners', pct: 10, tokens: '400,000,000', color: '#10B981', vesting: '12-month institutional lock followed by 12-month structured linear release.' },
];

interface TokenFact {
  label: string;
  value: string;
  mono?: boolean;
}

const TOKEN_FACTS: TokenFact[] = [
  { label: 'Token Ticker & Standard', value: 'BKG · Sovereign Hard-Asset Token', mono: true },
  { label: 'Total Supply Cap', value: '4,000,000,000 BKG (Fixed Cap, Immutable)' },
  { label: 'Gold Entitlement Per Token', value: '0.0197g Pure Gold (Fixed & Irrevocable)' },
  { label: 'Nominal Issuance Price', value: '$1.00 USD (Ref ~$2.85 @ $4,400/oz Spot)' },
  { label: 'Verified Contract (Ethereum)', value: '0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E', mono: true },
  { label: 'Shariah Governance & Structure', value: 'MRHB Certified · Mudarabah Digital Sukuk' },
  { label: 'Dual-Regulated Custodians', value: 'Taurus (FINMA, Switzerland) + Gambit (SC Malaysia)' },
  { label: 'Target Maturity Date', value: 'December 2030 Sovereign Redemption' },
  { label: 'Deflationary Mechanism', value: 'Quarterly NSR Buyback-and-Burn' },
  { label: 'Yield Mechanism', value: '1–25% Mudarabah Operational Profit Share' },
  { label: 'Patent Protection', value: 'USPTO + IPOS Application (20 Claims Filed)' },
  { label: 'Audited Smart Contracts', value: 'CertiK & Hashlock Formally Verified' },
];

const GOLD_COMPARISONS = [
  {
    feature: 'Annual Custody Fees',
    bkg: 'Zero',
    paxg: 'Zero',
    gld: '10–40 bp',
    kinesis: 'Zero',
    natgold: 'N/A',
    physical: '0–25 bp',
  },
  {
    feature: 'Gold Per Token / Share',
    bkg: '0.0197g Pure Gold',
    paxg: '1 troy oz',
    gld: '~0.01 oz / share',
    kinesis: '1 gram',
    natgold: 'None (in-ground)',
    physical: 'Physical bar/coin',
  },
  {
    feature: 'Yield / Profit Share',
    bkg: 'Mudarabah (1–25%)',
    paxg: 'None',
    gld: 'None',
    kinesis: 'Tx fee yield',
    natgold: 'None',
    physical: 'None',
  },
  {
    feature: 'Shariah Certified',
    bkg: 'Yes (MRHB SGB Certified)',
    paxg: 'No',
    gld: 'No',
    kinesis: 'No',
    natgold: 'No',
    physical: 'Contested',
  },
  {
    feature: 'Regulated Custody',
    bkg: 'Dual (FINMA, CH + SC Malaysia)',
    paxg: 'OCC (USA)',
    gld: 'SEC regulated',
    kinesis: 'Various',
    natgold: 'None',
    physical: 'Self / private vault',
  },
  {
    feature: 'Production Upside',
    bkg: 'Yes (Active Mining Concessions)',
    paxg: 'No',
    gld: 'No',
    kinesis: 'No',
    natgold: 'No (passive)',
    physical: 'No',
  },
  {
    feature: 'On-Chain Attestation',
    bkg: 'Continuous (60s API Oracles)',
    paxg: 'Monthly (KPMG report)',
    gld: 'Daily NAV',
    kinesis: 'Periodic Audits',
    natgold: 'None',
    physical: 'N/A',
  },
  {
    feature: 'Entry Pricing',
    bkg: 'Below Spot ($1.00 vs ~$2.85 Ref)',
    paxg: 'At spot',
    gld: 'At spot',
    kinesis: 'At spot',
    natgold: 'Variable',
    physical: 'At spot + premium',
  },
];

export default function TokenomicsPage() {
  const [selectedAlloc, setSelectedAlloc] = useState<number>(0);
  const [mudarabahMonths, setMudarabahMonths] = useState<number>(12);
  const [holdingTokens, setHoldingTokens] = useState<number>(50000);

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

  // Mudarabah Yield Calculation (Estimated 12.5% annualized based on Nevada $295.4M Year 2 EBITDA)
  const annualYieldRate = 0.125;
  const goldWeightGrams = (holdingTokens * 0.0197).toFixed(2);
  const estimatedYieldTokens = Math.round(holdingTokens * (annualYieldRate * (mudarabahMonths / 12)));
  const estimatedYieldUSD = (estimatedYieldTokens * 0.15).toFixed(2);
  const goldBackingGramsTotal = (Number(goldWeightGrams) + (estimatedYieldTokens * 0.0197)).toFixed(2);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <div className="badge badge-live" style={{ marginBottom: '12px' }}>
                MRHB Shariah Certified · Dual-Custody Gold Token
              </div>
              <p className="section-label">// INSTITUTIONAL RWA INFRASTRUCTURE</p>
              <h1>BKG <span className="text-gold">Tokenomics</span></h1>
              <p className={styles.headerSub}>
                A weight-denominated hard asset standard where each BKG token carries a fixed entitlement to <strong>0.0197g of 99.99% pure physical gold</strong>,
                coupled with a <strong>Mudarabah operational profit-sharing yield (1–25%)</strong> and dual-regulated institutional vaulting.
              </p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/presale" className="btn btn-primary">
                  Participate in Pre-Sale →
                </Link>
                <Link href="/certifications" className="btn btn-outline">
                  View Shariah & Custody Audits
                </Link>
              </div>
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
                      <span className={styles.donutNum}>4.0B</span>
                      <span className={styles.donutSub}>Total BKG Cap</span>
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
                    Supply Allocations & Vesting Architecture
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
              <h2 id="facts-heading" className={styles.sectionTitle}>BKG Institutional Specifications</h2>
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

        {/* ── 6-Way Gold Holding Comparison Matrix ── */}
        <section className="section" style={{ background: 'var(--surface-raised)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }} aria-labelledby="compare-heading">
          <div className="container">
            <ScrollReveal>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span className="badge badge-gold">COMPREHENSIVE BENCHMARK</span>
                <h2 id="compare-heading" style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--ivory)', marginTop: '8px' }}>
                  How Does BKG Compare to Other Ways to Hold Gold?
                </h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '680px', margin: '8px auto 0', fontSize: '0.95rem' }}>
                  A side-by-side institutional breakdown across custody, yield mechanisms, Shariah compliance, physical backing, and attestation frequency.
                </p>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.compareTable}>
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th style={{ background: 'rgba(201, 163, 90, 0.18)', color: 'var(--gold-light)' }}>BKG Sovereign Token</th>
                      <th>PAXG (Paxos)</th>
                      <th>Gold ETF (GLD)</th>
                      <th>Kinesis (KAU)</th>
                      <th>NatGold</th>
                      <th>Physical Bar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GOLD_COMPARISONS.map((row) => (
                      <tr key={row.feature}>
                        <td className={styles.compareFeature}>{row.feature}</td>
                        <td className={styles.compareBkg}>✓ {row.bkg}</td>
                        <td>{row.paxg}</td>
                        <td>{row.gld}</td>
                        <td>{row.kinesis}</td>
                        <td>{row.natgold}</td>
                        <td>{row.physical}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Mudarabah Yield & Profit-Sharing Simulator ── */}
        <section className={`section ${styles.burnSection}`} aria-labelledby="mudarabah-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.burnLayout}>
                <div className={styles.burnInfo}>
                  <p className="section-label">// ISLAMIC FINANCE & REVENUE SHARING</p>
                  <h2 id="mudarabah-heading">Mudarabah <span className="text-gold">Profit-Sharing Engine</span></h2>
                  <p className={styles.burnLead}>
                    BKG operates on a certified <strong>Mudarabah contractual structure</strong> (Rabb al-Mal & Mudarib partnership)
                    where token holders receive <strong>1–25% of operational mining revenues</strong> distributed as physical gold accrual and yield.
                  </p>
                  <p className={styles.burnSub}>
                    Unlike speculative utility tokens, BKG yield is generated from real industrial cash flows across PSV Nevada ($295.4M Year 2 EBITDA target)
                    and global concessions, fully compliant with Shariah standards and verified by the MRHB Governance Board.
                  </p>
                </div>

                <SpotlightCard className={styles.burnSimCard} spotlightColor="rgba(232, 184, 75, 0.22)">
                  <div className={styles.burnSimHeader}>
                    <span className="badge badge-gold">Mudarabah Yield Calculator</span>
                    <span className={styles.burnSimSub}>{mudarabahMonths} Months Holding Horizon</span>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--text-faint)' }}>BKG HOLDING SIZE:</span>
                      <span style={{ color: 'var(--gold-light)', fontWeight: 600 }}>{holdingTokens.toLocaleString()} BKG</span>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="500000"
                      step="5000"
                      value={holdingTokens}
                      onChange={(e) => setHoldingTokens(Number(e.target.value))}
                      className={styles.rangeInput}
                      aria-label="BKG Holding Size"
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--text-faint)' }}>TIME HORIZON (MONTHS):</span>
                      <span style={{ color: 'var(--gold-light)', fontWeight: 600 }}>{mudarabahMonths} Months</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="36"
                      step="3"
                      value={mudarabahMonths}
                      onChange={(e) => setMudarabahMonths(Number(e.target.value))}
                      className={styles.rangeInput}
                      aria-label="Holding Horizon Months"
                    />
                  </div>

                  <div className={styles.burnMetricsGrid}>
                    <div className={styles.burnMetricItem}>
                      <span className={styles.burnMetricLabel}>Physical Gold Entitlement</span>
                      <span className={styles.burnMetricVal}>{goldWeightGrams} g Pure Gold</span>
                    </div>
                    <div className={styles.burnMetricItem}>
                      <span className={styles.burnMetricLabel}>Estimated Profit Yield</span>
                      <span className={styles.burnMetricVal}>+{estimatedYieldTokens.toLocaleString()} BKG (${estimatedYieldUSD})</span>
                    </div>
                    <div className={styles.burnMetricItem} style={{ gridColumn: 'span 2' }}>
                      <span className={styles.burnMetricLabel}>Total Accumulated Gold Backing</span>
                      <span className={styles.burnMetricValGold}>{goldBackingGramsTotal} Grams 24K Physical Gold</span>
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
