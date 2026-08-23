'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const MINES = [
  {
    id: 1,
    name: 'Vander Mine · The Cash Bridge',
    region: 'Nevada, USA (Surface-Accessible)',
    reserves: '46,750 t (Y1) · 165,000 t (Y2)',
    grade: '9.0 g/t Au · 6.0 oz/t Ag',
    status: 'High-Grade Commercial Bridge',
    lastAudit: 'August 2026 Model v3.0d',
    auditor: 'US GAAP v3.0d / PSV Nevada',
    coords: 'Mine-Gate Value >$1,100 / t',
    annualYield: '100 → 600 TPD Scaling',
    pctOfTotal: 24.0,
    costPerTonne: '$280 / tonne blended',
    description: 'High-grade surface-accessible deposit that self-funds enterprise development by generating immediate, robust operational cash flow starting in Month 3 of operations.',
  },
  {
    id: 2,
    name: 'Lincoln 1 Mine · The Growth Engine',
    region: 'Nevada, USA (Underground-Accessible)',
    reserves: '88,825 t (Y1) · 522,500 t (Y2)',
    grade: '5.0 g/t Au · 7.0 oz/t Ag',
    status: 'Primary Volume Scaling Engine',
    lastAudit: 'August 2026 Model v3.0d',
    auditor: 'US GAAP v3.0d / PSV Nevada',
    coords: 'Underground Ore Body',
    annualYield: '20 → 2,000 TPD Scaling',
    pctOfTotal: 76.0,
    costPerTonne: '$245 / tonne blended',
    description: 'High-volume underground deposit driving hyper-scale to 2,600 TPD combined design capacity, unlocking $295.4M Year 2 EBITDA with superior operating leverage.',
  },
  {
    id: 3,
    name: 'Newcastle Claim · $524B Inferred Resource',
    region: 'Nevada, USA (10,000,000 Feed Tons)',
    reserves: '$523.95 Billion Gross In-Situ',
    grade: '0.618 oz/t Au · 7.1 oz/t Ag · PGM Rich',
    status: 'Inferred Resource Asset Base',
    lastAudit: 'August 17, 2026 Spot Deck',
    auditor: 'Kitco / Umicore / JM Bullion Deck',
    coords: 'Newcastle Mining Concession',
    annualYield: '6.45M oz Au · 74.1M oz Ag · 31.3M oz Ir',
    pctOfTotal: 100.0,
    costPerTonne: 'Multi-Metal PGM & Au Endowment',
    description: 'Major multi-metal deposit comprising $33.28B in Gold & Silver, and $490.67B in Platinum Group Metals (Iridium $247.4B, Rhodium $147.0B, Platinum $88.2B, Palladium $8.1B).',
  },
];

const NEWCASTLE_METALS = [
  { metal: 'Gold (Au)', recoveryOz: '6,451,920 oz', price: '$4,400 / oz', grossValue: '$28.39 Billion', change: '+193.3%' },
  { metal: 'Silver (Ag)', recoveryOz: '74,124,000 oz', price: '$66 / oz', grossValue: '$4.89 Billion', change: '+266.7%' },
  { metal: 'Iridium (Ir)', recoveryOz: '31,320,000 oz', price: '$7,900 / oz', grossValue: '$247.43 Billion', change: '+426.7%' },
  { metal: 'Rhodium (Rh)', recoveryOz: '16,704,000 oz', price: '$8,800 / oz', grossValue: '$147.00 Billion', change: '-25.4%' },
  { metal: 'Platinum (Pt)', recoveryOz: '50,112,000 oz', price: '$1,760 / oz', grossValue: '$88.20 Billion', change: '+76.0%' },
  { metal: 'Palladium (Pd)', recoveryOz: '6,055,200 oz', price: '$1,330 / oz', grossValue: '$8.05 Billion', change: '-50.7%' },
];

const COMPARISON_ROWS = [
  { param: 'Water Consumption', threeZero: 'ZERO (fully dry EDMSU process)', conv: 'Millions of litres/yr; contaminated effluent' },
  { param: 'Cyanide Usage', threeZero: 'ZERO (thiourea/glycine reagents)', conv: 'Tonnes of sodium cyanide/yr; lethal toxicity' },
  { param: 'Tailings Disposal', threeZero: 'ZERO waste — Sulbet 77 MPa concrete', conv: 'Tailings dams; catastrophic failure risks' },
  { param: 'Refractory Gold Recovery', threeZero: '88–94% recovery rate', conv: '45–65% with cyanide' },
  { param: 'Refined Gold Purity', threeZero: '99.9–99.99% (ASTM B562 Grade 1)', conv: 'Variable; requires secondary refinery' },
  { param: 'Energy (Pre-Concentration)', threeZero: '15 kW per 50 t/h (EDMSU)', conv: '200–500 kW per 50 t/h (flotation)' },
  { param: 'Processing Timeline', threeZero: 'Hours (PCE + Sulbet 1-2h cure)', conv: 'Weeks to months (heap leaching)' },
  { param: 'Deployment Speed', threeZero: 'Containerised modular — 48 hours', conv: 'Fixed plant; 12–24 months construction' },
  { param: 'Permitting Timeline', threeZero: '45–60 days (Vanderbilt model)', conv: '6–18 months typically' },
  { param: 'CO₂ Footprint', threeZero: 'Minimal (low power; Sulbet < Portland)', conv: 'High: energy & chemical intensive' },
  { param: 'ESG Compliance', threeZero: 'Transformative: eliminates top-3 ESG risks', conv: 'Persistent water, cyanide, dam risks' },
  { param: 'Reclamation Liability', threeZero: 'Near-zero: 0 tailings, 0 contamination', conv: 'Millions to billions in bonded liabilities' },
  { param: 'Secondary Revenue', threeZero: 'High-strength 77 MPa Sulbet sales', conv: 'None — waste is a pure cost center' },
  { param: 'Data Integrity', threeZero: 'Blockchain-verified, on-chain NSR', conv: 'Manual reporting; audit-dependent' },
];

const TIRS_MODULES = [
  { step: '01', title: 'EDMSU Pre-Concentration', desc: 'Water-free magnetic separation at 3,000 RPM. 50 t/h throughput, 15 kW draw, >70% inert dry backfill.' },
  { step: '02', title: 'PCE Electrochemical Refining', desc: 'Potential-Controlled Electrolysis with thiourea/glycine. 88–94% recovery, 99.99% ASTM B562 Grade 1 gold.' },
  { step: '03', title: 'Sulbet Molecular Lock', desc: '100% tailings converted into 77 MPa polymer concrete in 1–2 hours. Exceeds C55 bridge-grade standards with zero water.' },
  { step: '04', title: 'Digital Twin Telemetry', desc: 'Permissioned blockchain ledger calculating real-time on-chain Net Smelter Returns (NSR) and AI process tuning.' },
];

export default function GoldAssetsPage() {
  const [selectedMine, setSelectedMine] = useState<number>(1);
  const currentMine = MINES.find((m) => m.id === selectedMine) || MINES[0];

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// CONCESSION ASSETS & 3ZERO TECHNOLOGY</p>
              <h1>PSV Nevada & <span className="text-gold">3Zero EcoMining™</span></h1>
              <p className={styles.headerSub}>
                Bober Khan Wealth Holdings and BKW Tech license proprietary 3Zero Green Mining IP to PSV Nevada Mining Corp.
                Scaling from 100 TPD to 2,600 TPD across the Vander and Lincoln 1 mines with zero water, zero cyanide, and zero waste.
              </p>

              {/* ── Summary Stats Bar ── */}
              <div className={styles.summaryBar}>
                {[
                  { label: 'Combined Throughput', value: '2,600 TPD', sub: 'Full design capacity' },
                  { label: 'Year 2 GAAP Revenue', value: '$600.1M', sub: 'GAAP Model v3.0d' },
                  { label: 'Refractory Au Recovery', value: '88–94%', sub: 'PCE thiourea/glycine' },
                  { label: 'Newcastle In-Situ Base', value: '$523.95B', sub: 'August 2026 spot deck' },
                ].map((s) => (
                  <div key={s.label} className={styles.summaryItem}>
                    <span className={styles.summaryValue}>{s.value}</span>
                    <span className={styles.summaryLabel}>{s.label}</span>
                    <span className={styles.summarySub}>{s.sub}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Interactive Mine Sites Explorer ── */}
        <section className="section" aria-labelledby="mines-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.sectionHeader}>
                <div>
                  <span className="badge badge-gold">Nevada Assets</span>
                  <h2 id="mines-heading">Operational Concessions & Ore Resources</h2>
                </div>
                <div className={styles.mineTabs}>
                  {MINES.map((mine) => (
                    <button
                      key={mine.id}
                      type="button"
                      onClick={() => setSelectedMine(mine.id)}
                      className={`${styles.mineTab} ${selectedMine === mine.id ? styles.mineTabActive : ''}`}
                    >
                      {mine.name.split('·')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Featured Selected Mine Explorer */}
            <ScrollReveal delay={150}>
              <SpotlightCard className={styles.featuredMineCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                <div className={styles.mineTopRow}>
                  <div>
                    <span className="badge badge-live">{currentMine.status}</span>
                    <h3 className={styles.featuredMineTitle}>{currentMine.name}</h3>
                    <p className={styles.featuredMineRegion}>📍 {currentMine.region} · <code>{currentMine.coords}</code></p>
                  </div>
                  <div className={styles.reserveCrest}>
                    <span className={styles.reserveNum}>{currentMine.annualYield.split(' ')[0]}</span>
                    <span className={styles.reserveLabel}>{currentMine.annualYield}</span>
                  </div>
                </div>

                <p className={styles.mineDescription}>{currentMine.description}</p>

                {/* Progress bar */}
                <div className={styles.weightBarWrap}>
                  <div className={styles.weightBar}>
                    <div className={styles.weightBarFill} style={{ width: `${currentMine.pctOfTotal}%` }} />
                  </div>
                  <div className={styles.weightBarLabels}>
                    <span>Target Grade: <strong>{currentMine.grade}</strong></span>
                    <span>Cost Structure: <strong>{currentMine.costPerTonne}</strong></span>
                  </div>
                </div>

                {/* Grid of Technical Ore Metrics */}
                <div className={styles.mineTelemetryGrid}>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Target Tonnage / Reserves</span>
                    <span className={styles.teleVal}>{currentMine.reserves}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Ore Grade (Au / Ag)</span>
                    <span className={styles.teleVal}>{currentMine.grade}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Operating Model</span>
                    <span className={styles.teleVal}>{currentMine.auditor}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Blended Unit Cost</span>
                    <span className={styles.teleVal}>{currentMine.costPerTonne}</span>
                  </div>
                </div>

                {/* If Newcastle is selected, show metal breakdown table */}
                {selectedMine === 3 && (
                  <div className={styles.resourceGrid}>
                    {NEWCASTLE_METALS.map((m) => (
                      <div key={m.metal} className={styles.resourceBox}>
                        <span className={styles.resourceMetal}>{m.metal}</span>
                        <span className={styles.resourceVal}>{m.grossValue}</span>
                        <span className={styles.resourceSub}>{m.recoveryOz} @ {m.price} ({m.change})</span>
                      </div>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 15-Parameter Comparison Table ── */}
        <section className="section" aria-labelledby="compare-heading" style={{ paddingTop: 0 }}>
          <div className="container">
            <ScrollReveal>
              <div className={styles.sectionHeader}>
                <div>
                  <span className="badge badge-gold">Technology Benchmark</span>
                  <h2 id="compare-heading">3Zero EcoMining™ vs. Conventional Mining</h2>
                </div>
              </div>

              <div className={styles.tableSection}>
                <table className={styles.compareTable}>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>3Zero EcoMining™ (BKW Tech)</th>
                      <th>Conventional Mining</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.param}>
                        <td className={styles.compareParam}>{row.param}</td>
                        <td className={styles.compare3Zero}>✓ {row.threeZero}</td>
                        <td className={styles.compareConv}>{row.conv}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── TIRS 5-Step Process Circuit ── */}
        <section className={`section ${styles.pegSection}`} aria-labelledby="tirs-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.pegHeader}>
                <p className="section-label">// TOTAL INTEGRATED RECOVERY SYSTEM (TIRS)</p>
                <h2 id="tirs-heading">Closed-Loop <span className="text-gold">TIRS Architecture</span></h2>
                <p className={styles.pegLead}>
                  Raw Ore → EDMSU (dry separation) → PCE (electrochemical refining) → Sulbet (77 MPa concrete) → Digital Twin (on-chain verification).
                  Nothing enters a tailings dam. Nothing enters a waterway. Everything is tracked.
                </p>
              </div>
            </ScrollReveal>

            <div className={styles.pegGrid}>
              {TIRS_MODULES.map((s, idx) => (
                <ScrollReveal key={s.step} delay={idx * 80} direction="up">
                  <SpotlightCard className={styles.pegCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                    <div className={styles.pegCardHeader}>
                      <span className={styles.pegNum}>{s.step}</span>
                      <h3 className={styles.pegTitle}>{s.title}</h3>
                    </div>
                    <p className={styles.pegBody}>{s.desc}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
