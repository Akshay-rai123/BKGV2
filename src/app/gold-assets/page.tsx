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
    name: 'Concession Alpha · Tarkwa Basin',
    region: 'Western Region, Ghana',
    reserves: '6,200 kg',
    grade: '2.4 g/t Au',
    status: 'Active Commercial Extraction',
    lastAudit: 'June 2025',
    auditor: 'Bureau Veritas',
    coords: '5.3018° N, 1.9930° W',
    annualYield: '1,450 kg/yr',
    pctOfTotal: 48.4,
    description: 'High-grade open-pit and underground gold concession operating under long-term mineral rights granted by the Minerals Commission of Ghana.',
  },
  {
    id: 2,
    name: 'Concession Beta · Stepnogorsk District',
    region: 'Akmola Region, Kazakhstan',
    reserves: '4,100 kg',
    grade: '3.1 g/t Au',
    status: 'Active Commercial Extraction',
    lastAudit: 'May 2025',
    auditor: 'SGS Group',
    coords: '52.3512° N, 71.8845° E',
    annualYield: '980 kg/yr',
    pctOfTotal: 32.0,
    description: 'Tier-1 refractory ore deposit with established state-of-the-art carbon-in-leach processing facility and strict environmental compliance.',
  },
  {
    id: 3,
    name: 'Concession Gamma · Pataz Province',
    region: 'La Libertad, Peru',
    reserves: '2,500 kg',
    grade: '1.8 g/t Au',
    status: 'Development & Expansion',
    lastAudit: 'July 2025',
    auditor: 'Bureau Veritas',
    coords: '7.7342° S, 77.5891° W',
    annualYield: '620 kg/yr (Projected)',
    pctOfTotal: 19.6,
    description: 'Vein-hosted high-sulfidation gold system undergoing secondary exploration with significant upside reserve expansion potential.',
  },
];

const AUDIT_TRAIL = [
  { date: 'Q2 2025', auditor: 'Bureau Veritas', total: '12,800 kg', certId: 'BV-GOLD-2025-Q2', hash: '0x4e29...912a', verified: true },
  { date: 'Q1 2025', auditor: 'SGS Group', total: '11,400 kg', certId: 'SGS-XAU-2025-Q1', hash: '0x7b11...33d8', verified: true },
  { date: 'Q4 2024', auditor: 'Bureau Veritas', total: '9,800 kg', certId: 'BV-GOLD-2024-Q4', hash: '0x1c88...66fa', verified: true },
  { date: 'Q3 2024', auditor: 'SGS Group', total: '8,200 kg', certId: 'SGS-XAU-2024-Q3', hash: '0x9d44...21b0', verified: true },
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
              <p className="section-label">// PROOF OF PHYSICAL RESERVES</p>
              <h1>Gold Reserve <span className="text-gold">Portfolio</span></h1>
              <p className={styles.headerSub}>
                BKG holds direct operational mining concessions across three continents.
                Every physical ounce of extracted and vaulted gold is verified quarterly by global testing agencies.
              </p>

              {/* ── Summary Stats Bar ── */}
              <div className={styles.summaryBar}>
                {[
                  { label: 'Total Vaulted Reserves', value: '12,800 kg', sub: '411,530 Troy Oz' },
                  { label: 'Active Mine Concessions', value: '3 Sites', sub: 'Ghana · Kazakhstan · Peru' },
                  { label: 'Backing Ratio', value: '100.00%', sub: 'Real-time Oracle feed' },
                  { label: 'Latest Verification', value: 'Q2 2025', sub: 'Bureau Veritas certified' },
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
                  <span className="badge badge-gold">Geological Concessions</span>
                  <h2 id="mines-heading">Operational Mine Concessions</h2>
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
                    <p className={styles.featuredMineRegion}>📍 {currentMine.region} · Coords: <code>{currentMine.coords}</code></p>
                  </div>
                  <div className={styles.reserveCrest}>
                    <span className={styles.reserveNum}>{currentMine.reserves}</span>
                    <span className={styles.reserveLabel}>{currentMine.pctOfTotal}% of Total Portfolio</span>
                  </div>
                </div>

                <p className={styles.mineDescription}>{currentMine.description}</p>

                {/* Progress bar of concession weight */}
                <div className={styles.weightBarWrap}>
                  <div className={styles.weightBar}>
                    <div className={styles.weightBarFill} style={{ width: `${currentMine.pctOfTotal}%` }} />
                  </div>
                  <div className={styles.weightBarLabels}>
                    <span>Portfolio Share: <strong>{currentMine.pctOfTotal}%</strong></span>
                    <span>Annual Extraction Rate: <strong>{currentMine.annualYield}</strong></span>
                  </div>
                </div>

                {/* Grid of Technical Ore Metrics */}
                <div className={styles.mineTelemetryGrid}>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Certified Reserves</span>
                    <span className={styles.teleVal}>{currentMine.reserves}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Average Ore Grade</span>
                    <span className={styles.teleVal}>{currentMine.grade}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Inspection Authority</span>
                    <span className={styles.teleVal}>{currentMine.auditor}</span>
                  </div>
                  <div className={styles.teleBox}>
                    <span className={styles.teleLabel}>Last Physical Audit</span>
                    <span className={styles.teleVal}>{currentMine.lastAudit}</span>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Quarterly Audit Trail ── */}
        <section className={`section ${styles.auditSection}`} aria-labelledby="audit-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.auditLayout}>
                <div className={styles.auditInfo}>
                  <p className="section-label">// AUDIT INTEGRITY</p>
                  <h2 id="audit-heading">Quarterly <span className="text-gold">Audit Trail</span></h2>
                  <p className={styles.auditLead}>
                    BKG engages internationally recognized independent inspection agencies (Bureau Veritas and SGS Group)
                    to conduct quarterly on-site assay testing, vault physical weighing, and purity validation.
                  </p>
                  <div className={styles.auditStatsBox}>
                    <div className={styles.auditStatItem}>
                      <span className={styles.auditStatNum}>100%</span>
                      <span className={styles.auditStatLabel}>Historical Pass Rate</span>
                    </div>
                    <div className={styles.auditStatItem}>
                      <span className={styles.auditStatNum}>4 Qtrs</span>
                      <span className={styles.auditStatLabel}>Continuous Verification</span>
                    </div>
                  </div>
                </div>

                <div className={styles.auditList}>
                  {AUDIT_TRAIL.map((a) => (
                    <SpotlightCard key={a.date} className={styles.auditRow} spotlightColor="rgba(200, 151, 58, 0.18)">
                      <div className={styles.auditRowTop}>
                        <div>
                          <span className={styles.auditDate}>{a.date} Audit Report</span>
                          <span className={styles.auditCertId}>Cert: {a.certId}</span>
                        </div>
                        <span className="badge badge-success">Verified Physical Gold ✓</span>
                      </div>

                      <div className={styles.auditRowMeta}>
                        <div>
                          <span className={styles.metaLabel}>Auditor:</span>{' '}
                          <span className={styles.metaVal}>{a.auditor}</span>
                        </div>
                        <div>
                          <span className={styles.metaLabel}>Verified Total:</span>{' '}
                          <span className={styles.metaValGold}>{a.total}</span>
                        </div>
                        <div>
                          <span className={styles.metaLabel}>Hash:</span>{' '}
                          <code className={styles.hashVal}>{a.hash}</code>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 4-Step Peg Mechanics ── */}
        <section className={`section ${styles.pegSection}`} aria-labelledby="peg-heading">
          <div className="container">
            <ScrollReveal>
              <div className={styles.pegHeader}>
                <p className="section-label">// ON-CHAIN PEG ARCHITECTURE</p>
                <h2 id="peg-heading">The Gold-to-Token <span className="text-gold">Peg Mechanism</span></h2>
                <p className={styles.pegLead}>
                  How physical gold from our active mining operations translates into an immutable, liquid digital asset.
                </p>
              </div>
            </ScrollReveal>

            <div className={styles.pegSteps}>
              {[
                { step: '01', title: 'Extraction & Vaulting', desc: 'Raw ore is refined to 99.99% pure bullion and deposited into insured, regulated vaults.' },
                { step: '02', title: 'Independent Physical Audit', desc: 'Bureau Veritas & SGS physically assay and weigh all bullion, issuing certified proof documents.' },
                { step: '03', title: 'Decentralized Oracle Feed', desc: 'Chainlink decentralized nodes relay certified reserve weights and cryptographic hashes on-chain.' },
                { step: '04', title: 'Algorithmic 100% Backing', desc: 'BKGT smart contracts continuously balance circulating supply against verified vault reserves.' },
              ].map((s, idx) => (
                <ScrollReveal key={s.step} delay={idx * 100} direction="up">
                  <SpotlightCard className={styles.pegCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                    <span className={styles.pegStepNum}>{s.step}</span>
                    <h3 className={styles.pegStepTitle}>{s.title}</h3>
                    <p className={styles.pegStepDesc}>{s.desc}</p>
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
