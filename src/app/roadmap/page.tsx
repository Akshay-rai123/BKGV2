'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const PHASES = [
  {
    phase: 'Phase 1',
    period: '2013–2024',
    title: 'IP Genesis, Industrial Verification & Materials Testing',
    status: 'complete',
    desc: 'Foundational development of Potential-Controlled Electrolysis (PCE), KGHM and ENAMI industrial testing, WAT 77 MPa Sulbet testing, and Osman Patent assignment.',
    milestones: [
      { title: 'KGHM Polska Miedź Industrial PCE Validation (>98% Current Efficiency)', date: '2013', done: true },
      { title: 'Osman Digital Twin Patent (WO2015/142160) Assigned to Bober Khan', date: '2015', done: true },
      { title: 'Caneca Concession NI 43-101 Technical Study (1.97M oz Au MRE, Mexplore Minerals)', date: '2019', done: true },
      { title: 'ENAMI Chile Polymetallic Electrochemical Verification (>95% Ag)', date: '2020', done: true },
      { title: 'Sulbet Molecular Lock Polymer Concrete 77 MPa Certification (WAT)', date: '2023', done: true },
      { title: 'BKW Tech Pte Ltd Established as Exclusive Global Licensor', date: '2024', done: true },
    ],
  },
  {
    phase: 'Phase 2',
    period: '2025–Q1 2026',
    title: 'Institutional Moat, Shariah Certification & Dual Custody',
    status: 'complete',
    desc: 'Execution of Category A exclusive US rights, MRHB Shariah Governance Board certification, Taurus FINMA & Gambit SC Malaysia custody agreements, and US patent filings.',
    milestones: [
      { title: 'MRHB Shariah Governance Board Certification (Mudarabah & Digital Sukuk)', date: 'Q1 2026', done: true },
      { title: 'Taurus-PROTECT (FINMA Switzerland) & Gambit (SC Malaysia) Custody Executed', date: 'Q2 2026', done: true },
      { title: 'Category A Exclusive US Rights Executed under Strategic JV Agreement', date: 'Apr 2025', done: true },
      { title: 'US Utility Patent Application Filed (16 Novel Claims: TIRS Stack)', date: 'Aug 2026', done: true },
      { title: 'Newcastle Claim $523.95B Inferred Resource Valuation Completed', date: 'Aug 2026', done: true },
    ],
  },
  {
    phase: 'Phase 3',
    period: 'Q2–Q4 2026',
    title: 'BKG Pre-Sale Launch, Coverage Ratio Engine & Mine 2 Onboarding',
    status: 'current',
    desc: 'Launch of Phase 1 Seed Presale at $0.05 / BKG, live coverage ratio calculation engine, Vander surface mining ramp, and Concession 02 (Madagascar) onboarding.',
    milestones: [
      { title: 'Official BKG Multi-Tier Pre-Sale Launch (Seed Phase @ $0.05 / BKG)', date: 'Q3 2026', done: true },
      { title: 'Live Coverage Ratio Computation Oracle & Proof-of-Reserve Smart Contracts', date: 'Q3 2026', done: true },
      { title: 'Vander Mine Surface Extraction Commissioning (100 → 600 TPD)', date: 'Month 3', done: true },
      { title: 'Concession 02 Onboarding: Ambohimahamasina (Madagascar 12,400 Ha)', date: 'Q4 2026', done: false },
      { title: 'CertiK & Hashlock Formal Mathematical Verification Audits Published', date: 'Q4 2026', done: false },
    ],
  },
  {
    phase: 'Phase 4',
    period: '2027',
    title: 'Full Design Scale (2,600 TPD), Mudarabah Yield & Mine 3 Onboarding',
    status: 'upcoming',
    desc: 'Achieving full 2,600 TPD throughput in Nevada ($295.4M EBITDA), quarterly Mudarabah profit-sharing distributions (1–25%), and Concession 03 (Romania) integration.',
    milestones: [
      { title: 'Dual-Mine Platform Hits 2,600 TPD Combined Design Capacity', date: 'Q1 Y2', done: false },
      { title: 'Mudarabah Operational Profit-Sharing Yield Distributed to Token Holders', date: 'Quarterly', done: false },
      { title: 'Caneca Concession 20,000m Stage 1 & 2 Diamond Drilling Expansion', date: '2027', done: false },
      { title: 'Concession 03 Integration: Apuseni Gold Belt (Romania / European Union)', date: 'Q2 2027', done: false },
      { title: 'Sulbet Secondary Construction Material Commercial Sales Channels', date: '2027', done: false },
      { title: 'West African Green Corridor (Concession 04) Exploration Kickoff', date: '2027', done: false },
    ],
  },
  {
    phase: 'Phase 5',
    period: '2028–2030',
    title: 'Multi-Chain DEX/CEX Listings & December 2030 Sovereign Redemption',
    status: 'upcoming',
    desc: 'Public listing on tier-1 global exchanges across BSC, Ethereum, Solana, and Lumia, scaling the PaaS multi-mine infrastructure toward the December 2030 sovereign redemption cycle.',
    milestones: [
      { title: 'Tier-1 Centralized & Decentralized Exchange Listings (BSC, ETH, SOL, Lumia)', date: '2028', done: false },
      { title: 'Sovereign Wealth Fund Direct Ingestion & Sukuk Institutional Placement', date: '2028+', done: false },
      { title: 'Global Multi-Mine PaaS Expansion (>10 Concessions in Active Backing Pool)', date: '2029', done: false },
      { title: 'December 2030 Target Sovereign Physical Bullion Redemption Cycle', date: 'Dec 2030', done: false },
    ],
  },
];

export default function RoadmapPage() {
  const [filter, setFilter] = useState<'all' | 'complete' | 'current' | 'upcoming'>('all');

  const filteredPhases = PHASES.filter((p) => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// DEVELOPMENT MASTER PLAN</p>
              <h1>Ecosystem <span className="text-gold">Roadmap</span></h1>
              <p className={styles.headerSub}>
                A structured, disciplined engineering roadmap guiding BKG from initial concession acquisition
                to global sovereign digital asset benchmark.
              </p>

              {/* Status Filter Tabs */}
              <div className={styles.filters} role="tablist" aria-label="Filter roadmap milestones">
                {[
                  { id: 'all', label: 'All Phases' },
                  { id: 'complete', label: 'Completed' },
                  { id: 'current', label: 'Active Sprint' },
                  { id: 'upcoming', label: 'Upcoming Horizons' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id as typeof filter)}
                    className={`${styles.filterBtn} ${filter === tab.id ? styles.filterActive : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Timeline ── */}
        <section className="section">
          <div className="container">
            <div className={styles.timelineList}>
              {filteredPhases.map((phase, idx) => (
                <ScrollReveal key={phase.phase} delay={idx * 100} direction="up">
                  <div className={`${styles.phaseContainer} ${styles[phase.status]}`}>
                    {/* Visual Connector Dot & Line */}
                    <div className={styles.connectorCol} aria-hidden="true">
                      <div className={styles.nodeWrapper}>
                        {phase.status === 'complete' && (
                          <div className={styles.nodeComplete}>✓</div>
                        )}
                        {phase.status === 'current' && (
                          <div className={styles.nodeCurrent}>
                            <span className={styles.currentPulse} />
                          </div>
                        )}
                        {phase.status === 'upcoming' && (
                          <div className={styles.nodeUpcoming} />
                        )}
                      </div>
                      <div className={styles.connLine} />
                    </div>

                    {/* Milestone Card */}
                    <SpotlightCard
                      className={styles.phaseCard}
                      spotlightColor={phase.status === 'current' ? 'rgba(232, 184, 75, 0.25)' : 'rgba(200, 151, 58, 0.15)'}
                    >
                      <div className={styles.cardTop}>
                        <div className={styles.phaseMeta}>
                          <span className={styles.phaseNumber}>{phase.phase}</span>
                          <span className={styles.phasePeriod}>{phase.period}</span>
                        </div>
                        <span
                          className={`badge ${
                            phase.status === 'complete'
                              ? 'badge-success'
                              : phase.status === 'current'
                              ? 'badge-live'
                              : 'badge-gold'
                          }`}
                        >
                          {phase.status === 'complete' ? 'Completed' : phase.status === 'current' ? 'In Active Development' : 'Upcoming'}
                        </span>
                      </div>

                      <h2 className={styles.phaseTitle}>{phase.title}</h2>
                      <p className={styles.phaseDesc}>{phase.desc}</p>

                      <div className={styles.milestonesGrid}>
                        {phase.milestones.map((m) => (
                          <div key={m.title} className={`${styles.milestoneItem} ${m.done ? styles.milestoneDone : ''}`}>
                            <span className={styles.milestoneIcon}>
                              {m.done ? '✓' : '○'}
                            </span>
                            <div className={styles.milestoneText}>
                              <span className={styles.milestoneTitle}>{m.title}</span>
                              <span className={styles.milestoneDate}>{m.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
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
