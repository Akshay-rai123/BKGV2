'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const CONCESSIONS = [
  {
    id: 1,
    code: 'CONCESSION-01',
    name: 'PSV Nevada Concession · Anchor Asset',
    region: 'Nevada, USA (Vander & Lincoln 1 Mines)',
    tier: 'Tier-1 Planned Anchor',
    reserves: '10M Feed Tons modeled (internal desk note — not proven reserves)',
    grade: '9.0 g/t Au (Vander target) · 5.0 g/t Au (Lincoln 1 target)',
    status: 'Pre-Production · Initial Pilot Target: 100 TPD',
    lastAudit: 'Internal Model v3.0d (August 2026)',
    auditor: 'PSV Nevada Internal Model (not NI 43-101)',
    tech: 'Dry Separation + Cyanide-Free Extraction + Tailings Concrete',
    contribution: 'Primary planned bullion supply (pre-production stage)',
    pctOfTotal: 50.0,
    costPerTonne: '$245–$280 / tonne modeled',
    description: 'Planned anchor US operating concession targeting a staged 100 TPD surface pilot before evaluating expansion toward a long-term 2,600 TPD design goal. Note: the 2019 NI 43-101 report in our Vault covers Caneca (Mexico), NOT Nevada.',
  },
  {
    id: 2,
    code: 'CONCESSION-02',
    name: 'Caneca Concession · Tamaulipas, Mexico (Separate Pipeline Asset)',
    region: 'Sierra Madre Oriental, Tamaulipas, Mexico (60 Ha · Title #221621)',
    tier: 'Separate Mexico Claim · 2019 NI 43-101',
    reserves: '259k oz Au Measured · 514k oz Indicated · 1.20M oz Inferred (2019 MRE)',
    grade: '0.70–1.00 g/t Au (Disseminated) · 81–150 g/t Ag · 22% Zn',
    status: '2019 Resource Report Only — Not Producing',
    lastAudit: '27 Dec 2019 NI 43-101 Report (V3-r2)',
    auditor: 'Fernando Jiménez G., QP / Mexplore Minerals',
    tech: 'Planned Dry Separation + Cyanide-Free Extraction',
    contribution: 'Separate pipeline asset (NOT Nevada)',
    pctOfTotal: 22.0,
    costPerTonne: '$175 / tonne modeled',
    description: 'Separate 60-hectare pipeline claim in Tamaulipas, Mexico — NOT the PSV Nevada site. Mineral resources (Measured, Indicated, Inferred) are not proven mineral reserves until economic viability is demonstrated.',
  },
  {
    id: 3,
    code: 'CONCESSION-03',
    name: 'Ambohimahamasina Concession · Madagascar',
    region: 'Fianarantsoa Province, Madagascar (12,400 Ha)',
    tier: 'Pipeline Onboarding',
    reserves: '2,850,000 t High-Grade Alluvial & Hard-Rock',
    grade: '4.2 g/t Au Average Head Grade',
    status: 'Feasibility Completed · Permitting Phase',
    lastAudit: 'Q2 2026 Geological Survey',
    auditor: 'BKWH International Mining Division',
    tech: 'Modular Containerised EDMSU (Dry)',
    contribution: '+28,000 oz / yr Additional Vaulted Bullion',
    pctOfTotal: 14.0,
    costPerTonne: '$195 / tonne blended',
    description: 'High-grade primary and alluvial gold deposit in Madagascar slated for containerised 3Zero dry processing deployment without requiring river or local water consumption.',
  },
  {
    id: 4,
    code: 'CONCESSION-04',
    name: 'Apuseni Gold Belt · Romania (European Union)',
    region: 'Apuseni Mountains, Romania (Historic Polymetallic)',
    tier: 'Pipeline Exploration',
    reserves: '4,200,000 t Refractory Polymetallic Tailings & Veins',
    grade: '3.8 g/t Au · 42.0 g/t Ag',
    status: 'Technology Licensing Evaluation',
    lastAudit: 'Q1 2026 Historical Reserve Audit',
    auditor: 'NANO TECH SP Z O O Engineering',
    tech: 'PCE Electrochemical Extraction + Sulbet',
    contribution: '+35,000 oz / yr Non-Cyanide Bullion',
    pctOfTotal: 8.0,
    costPerTonne: '$210 / tonne blended',
    description: 'Historic European polymetallic deposit ideally suited for PCE non-cyanide hydrometallurgy and 100% tailings neutralization into Sulbet 77 MPa polymer concrete.',
  },
  {
    id: 5,
    code: 'CONCESSION-05',
    name: 'West African Green Corridor · Ghana / Mali',
    region: 'Birimian Greenstone Belt, West Africa (18,500 Ha)',
    tier: 'Strategic Pipeline JV',
    reserves: '6,500,000 t Primary Orogenic Gold System',
    grade: '2.9 g/t Au Open-Pit Accessible',
    status: 'Preliminary JV Structuring',
    lastAudit: 'BKWH Strategic Desk 2026',
    auditor: 'Joint Venture Technical Board',
    tech: 'Dry Magnetic EDMSU + Solar Powered PCE',
    contribution: '+50,000 oz / yr Sovereign Asset Inflow',
    pctOfTotal: 6.0,
    costPerTonne: '$180 / tonne blended',
    description: 'Strategic expansion corridor across prolific West African greenstone belts, utilizing solar-powered PCE container units to eliminate hazardous cyanide in artisanal & commercial belts.',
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

const CANECA_METALS = [
  { metal: 'Gold (Au) — Total MRE', recoveryOz: '1,971,515 oz (259k Measured / 514k Indicated / 1.20M Inferred)', price: '0.70–1.00 g/t Avg', grossValue: '$8.67 Billion', change: 'NI 43-101 MRE' },
  { metal: 'Silver (Ag) — Total MRE', recoveryOz: '213,000,512 oz (34.2M Measured / 41.2M Indicated / 137.6M Inferred)', price: '81.00–150 g/t Avg', grossValue: '$14.06 Billion', change: 'NI 43-101 MRE' },
  { metal: 'Zinc (Zn) — Lola MVT', recoveryOz: '94,833 MT (43.1k M / 51.7k Ind)', price: '16.0–22.0% Zn Grade', grossValue: '$284.5 Million', change: 'High Grade MVT' },
  { metal: 'Lead (Pb) — Lola MVT', recoveryOz: '21,531 MT (9.8k M / 11.6k Ind)', price: '4.0–5.0% Pb Grade', grossValue: '$45.2 Million', change: 'Mesothermal' },
  { metal: 'Indium (In₂O₃)', recoveryOz: 'Strategic By-Product (Core Halos)', price: 'Up to 2.29% In₂O₃ Assays', grossValue: 'Critical Mineral', change: 'Tech / REE Potential' },
  { metal: 'Concession Concession Claim', recoveryOz: '60 Hectares (Title #221621)', price: '20,000m Stage 1 & 2 Diamond Drill Plan', grossValue: 'Pre-Feasibility Target', change: 'Valid to 2054' },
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

const ATTESTATION_STEPS = [
  { step: '01', title: 'Mine-Site IoT Telemetry', desc: 'EDMSU dry separation & PCE optical sensors capture real-time extraction weights and head grade data at the mine gate.' },
  { step: '02', title: 'Independent Assayer Audit', desc: 'Bureau Veritas & SGS Group conduct physical batch assays and certify 99.99% pure ASTM B562 Grade 1 gold bar weights.' },
  { step: '03', title: 'Dual-Regulated Vault Intake', desc: 'Bullion is transferred into FINMA-regulated Taurus (Geneva) and SC Malaysia-regulated Gambit institutional vaults.' },
  { step: '04', title: 'Digital Twin Tokenization', desc: 'WO2015/142160 patent protocol mints tamper-proof digital certificates linked to specific physical serial numbers.' },
  { step: '05', title: 'Coverage Ratio Engine', desc: 'On-chain smart contracts automatically recompute (Total Gold In Custody × 1e18) / (BKG × 197) to enforce 100%+ backing.' },
];

export default function GoldAssetsPage() {
  const [selectedConcession, setSelectedConcession] = useState<number>(1);
  const current = CONCESSIONS.find((c) => c.id === selectedConcession) || CONCESSIONS[0];

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <div className="badge badge-live" style={{ marginBottom: '12px' }}>
                Multi-Concession Infrastructure · Sovereign Bullion Pipeline
              </div>
              <p className="section-label">// GLOBAL ASSET PORTFOLIO & RECOVERY ENGINE</p>
              <h1>Concessions Portfolio & <span className="text-gold">Attestation Loop</span></h1>
              <p className={styles.headerSub}>
                Bober Khan Wealth Holdings tokenizes multi-mine gold production under the proprietary 3Zero EcoMining™ architecture.
                From Tier-1 anchor operations in Nevada to global pipeline concessions in Madagascar and Romania, each mine expands the aggregate collateral backing of BKG.
              </p>

              {/* ── Summary Stats Bar ── */}
              <div className={styles.summaryBar}>
                {[
                  { label: 'Anchor Throughput', value: '2,600 TPD', sub: 'PSV Nevada design capacity' },
                  { label: 'Year 2 GAAP EBITDA', value: '$295.4M', sub: 'GAAP Model v3.0d' },
                  { label: 'Target Gold Entitlement', value: '0.0197g', sub: 'Per BKG token' },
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

        {/* ── Interactive Concessions Explorer ── */}
        <section className="section" aria-labelledby="concessions-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.sectionHeader}>
                <div>
                  <span className="badge badge-gold">GLOBAL PORTFOLIO</span>
                  <h2 id="concessions-heading">Concessions & Pipeline Assets</h2>
                </div>
                <div className={styles.mineTabs}>
                  {CONCESSIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedConcession(c.id)}
                      className={`${styles.mineTab} ${selectedConcession === c.id ? styles.mineTabActive : ''}`}
                    >
                      {c.name.split('·')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Featured Selected Concession Explorer */}
            <ScrollReveal delay={150}>
              <SpotlightCard className={styles.featuredMineCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                <div className={styles.mineTopRow}>
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                      <span className="badge badge-live">{current.tier}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--gold-light)' }}>{current.code}</span>
                    </div>
                    <h3 className={styles.featuredMineTitle}>{current.name}</h3>
                    <p className={styles.featuredMineRegion}>📍 {current.region}</p>
                  </div>
                  <div className={styles.reserveCrest}>
                    <span className={styles.reserveNum}>{current.pctOfTotal}%</span>
                    <span className={styles.reserveLabel}>Portfolio Weight</span>
                  </div>
                </div>

                <p className={styles.mineDescription}>{current.description}</p>

                {/* Progress bar */}
                <div className={styles.weightBarWrap}>
                  <div className={styles.weightBar}>
                    <div className={styles.weightBarFill} style={{ width: `${current.pctOfTotal}%` }} />
                  </div>
                  <div className={styles.weightBarLabels}>
                    <span>Target Grade: <strong>{current.grade}</strong></span>
                    <span>Technology: <strong>{current.tech}</strong></span>
                  </div>
                </div>

                {/* Grid of Technical Ore Metrics */}
                <div className={styles.mineTelemetryGrid}>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Target Tonnage / Reserves</span>
                    <span className={styles.teleVal}>{current.reserves}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Ore Grade (Head Grade)</span>
                    <span className={styles.teleVal}>{current.grade}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Auditing & Verification</span>
                    <span className={styles.teleVal}>{current.auditor}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Bullion Contribution</span>
                    <span className={styles.teleVal} style={{ color: 'var(--gold-light)' }}>{current.contribution}</span>
                  </div>
                </div>

                {/* If Nevada is selected, show metal breakdown table */}
                {selectedConcession === 1 && (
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

                {/* If Caneca is selected, show Caneca MRE breakdown table */}
                {selectedConcession === 2 && (
                  <div className={styles.resourceGrid}>
                    {CANECA_METALS.map((m) => (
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

        {/* ── 5-Step Attestation Loop (IoT -> Vault -> Blockchain) ── */}
        <section className="section" style={{ background: 'var(--surface-raised)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
          <div className="container">
            <ScrollReveal>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <p className="section-label">// PROOF OF RESERVES ARCHITECTURE</p>
                <h2>The 5-Step <span className="text-gold">Attestation Loop</span></h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '680px', margin: '8px auto 0' }}>
                  How raw ore at the mine gate is verified, vaulted in FINMA & SC Malaysia facilities, and mathematically mapped to BKG tokens on-chain.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {ATTESTATION_STEPS.map((s) => (
                  <SpotlightCard key={s.step} spotlightColor="rgba(200, 151, 58, 0.18)" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--gold-light)' }}>{s.step}</span>
                      <span className="badge badge-gold">VERIFIED</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--ivory)', marginTop: '4px' }}>{s.title}</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>{s.desc}</p>
                  </SpotlightCard>
                ))}
              </div>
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
                        <td data-label="Parameter" className={styles.compareParam}>{row.param}</td>
                        <td data-label="3Zero EcoMining™" className={styles.compare3Zero}>✓ {row.threeZero}</td>
                        <td data-label="Conventional Mining" className={styles.compareConv}>{row.conv}</td>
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
