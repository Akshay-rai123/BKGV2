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
    title: 'IP Genesis, Electrochemical Validation & Materials Testing',
    status: 'complete',
    desc: 'Foundational development of Potential-Controlled Electrolysis (PCE), KGHM and ENAMI industrial testing, WAT 77 MPa Sulbet testing, and Osman Patent assignment.',
    milestones: [
      { title: 'KGHM Polska Miedź Industrial PCE Validation (>98% Current Efficiency)', date: '2013', done: true },
      { title: 'Osman Digital Twin Patent (WO2015/142160) Assigned to Bober Khan', date: '2015', done: true },
      { title: 'ENAMI Chile Polymetallic Electrochemical Verification (>95% Ag)', date: '2020', done: true },
      { title: 'Sulbet Molecular Lock Polymer Concrete 77 MPa Certification (WAT)', date: '2023', done: true },
      { title: 'BKW Tech Pte Ltd Established as Exclusive Global Licensor', date: '2024', done: true },
    ],
  },
  {
    phase: 'Phase 2',
    period: '2025–Q1 2026',
    title: 'Category A US Licence & Patent Architecture',
    status: 'complete',
    desc: 'Execution of Category A exclusive US operating rights, US utility patent application filing, and Delaware institutional corporate architecture.',
    milestones: [
      { title: 'Category A Exclusive US Rights Executed under Strategic JV Agreement', date: 'Apr 2025', done: true },
      { title: 'BKW Tech Acquires 30,000,000 Equity Shares (25%) in PSV Nevada', date: 'Apr 2025', done: true },
      { title: 'US Utility Patent Application Filed (16 Novel Claims: TIRS Stack)', date: 'Aug 2026', done: true },
      { title: 'Primebank (Iowa) FDIC Banking & FinCEN Compliance Framework', date: 'Aug 2026', done: true },
      { title: 'Newcastle Claim $523.95B Inferred Resource Valuation Completed', date: 'Aug 2026', done: true },
    ],
  },
  {
    phase: 'Phase 3',
    period: 'Q2–Q4 2026',
    title: 'PSV Nevada Commercial Deployment & Cash Bridge',
    status: 'current',
    desc: 'Commissioning of EDMSU dry separation and PCE modular units in Nevada, Vander Mine Month 3 cash bridge, and Digital Twin on-chain NSR live stream.',
    milestones: [
      { title: 'Vander Mine Surface Extraction Commissioning (100 → 600 TPD)', date: 'Month 3', done: true },
      { title: 'Lincoln 1 Mine Underground Ramp Initiation (20 → 2,000 TPD)', date: 'Q3 2026', done: false },
      { title: 'Modular EDMS OKAN MC-300/400 Mill Synchronized Deployment', date: 'Q3 2026', done: false },
      { title: 'Digital Twin On-Chain Net Smelter Return (NSR) Telemetry Engine', date: 'Q4 2026', done: false },
      { title: 'Year 1 Revenue Target: $121.1M GAAP ($55.3M EBITDA)', date: 'Year 1 End', done: false },
    ],
  },
  {
    phase: 'Phase 4',
    period: '2027',
    title: 'Full Design Scale (2,600 TPD) & Dividend Yield',
    status: 'upcoming',
    desc: 'Achieving full 2,600 TPD throughput, $600.1M Year 2 revenue, $295.4M EBITDA, and distributing 128.5% cumulative semi-annual investor yield.',
    milestones: [
      { title: 'Dual-Mine Platform Hits 2,600 TPD Combined Design Capacity', date: 'Q1 Y2', done: false },
      { title: 'Year 2 Revenue Target: $600.1M ($295.4M EBITDA at 49.2% Margin)', date: 'Y2 Total', done: false },
      { title: '128.5% Cumulative Cash Dividend Payout ($10.3M Pro-Rata Distribution)', date: 'Month 24', done: false },
      { title: 'Sulbet Secondary Construction Material Commercial Sales Channels', date: '2027', done: false },
      { title: 'Africa Replication Pipeline Initiation (Madagascar, Uganda, Nigeria, Zambia)', date: '2027', done: false },
    ],
  },
  {
    phase: 'Phase 5',
    period: '2027+',
    title: 'Global 3Zero Licensing Platform & Capital Markets Listing',
    status: 'upcoming',
    desc: 'Multi-continent expansion across Romania, Poland, and the Middle East, scaling the global 3Zero licensing platform toward institutional listing at premium ESG multiples.',
    milestones: [
      { title: 'European Concession Replication (Romania & Poland Expansion)', date: '2027+', done: false },
      { title: 'Middle East Precious Metals Extraction & Tailings Remediation', date: '2027+', done: false },
      { title: 'Global 3Zero Clean-Tech Licensing Network Expansion', date: '2028', done: false },
      { title: 'Institutional Capital Markets Direct Listing at Premium ESG Multiple', date: '2028', done: false },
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
