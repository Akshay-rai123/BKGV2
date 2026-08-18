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
    period: 'Q1–Q2 2025',
    title: 'Institutional Foundation & Concessions',
    status: 'complete',
    desc: 'Establishment of multi-jurisdictional legal structures, initial gold mine concession acquisitions, and custodial frameworks.',
    milestones: [
      { title: 'Company Incorporation & Multi-Jurisdiction Legal Entity', date: 'Jan 2025', done: true },
      { title: 'Regulatory Compliance & Asset Tokenization Framework', date: 'Feb 2025', done: true },
      { title: 'Core Executive Team Assembly & Board Appointment', date: 'Feb 2025', done: true },
      { title: 'Concession #1 (Tarkwa Basin, Ghana) Secured', date: 'Mar 2025', done: true },
      { title: 'Institutional Whitepaper v2.1 Publication', date: 'Apr 2025', done: true },
      { title: 'Custodian & Regulated Vaulting Agreements Executed', date: 'May 2025', done: true },
    ],
  },
  {
    phase: 'Phase 2',
    period: 'Q3 2025',
    title: 'Smart Contract Architecture & TGE',
    status: 'complete',
    desc: 'Full smart contract implementation, independent third-party security audits, and decentralized exchange liquidity deployment.',
    milestones: [
      { title: 'ERC-20 Token Architecture & Gas Optimization', date: 'Jun 2025', done: true },
      { title: 'CertiK Comprehensive Security Audit (0 Critical Findings)', date: 'Jul 2025', done: true },
      { title: 'BKGT Public Token Launch & Decentralized Liquidity Pool', date: 'Aug 2025', done: true },
      { title: 'Tier-1 Centralized Exchange Listings Initiated', date: 'Aug 2025', done: true },
      { title: 'Chainlink Decentralized Proof-of-Reserve Oracle Integration', date: 'Sep 2025', done: true },
    ],
  },
  {
    phase: 'Phase 3',
    period: 'Q4 2025',
    title: 'Platform Expansion & Concession #2',
    status: 'current',
    desc: 'Activation of the Web3 investor portal, activation of second mine site in Kazakhstan, and initial quarterly burn event.',
    milestones: [
      { title: 'Web3 Investor Dashboard with Live Holding Valuations', date: 'Oct 2025', done: true },
      { title: 'Mine Concession #2 (Stepnogorsk, KZ) Commercial Extraction', date: 'Nov 2025', done: false },
      { title: 'Institutional Treasury Allocations & Corporate Custody', date: 'Nov 2025', done: false },
      { title: 'Quarterly Buyback & Deflationary Burn Event #1', date: 'Dec 2025', done: false },
    ],
  },
  {
    phase: 'Phase 4',
    period: 'H1 2026',
    title: 'Multi-Chain Scale & DeFi Integrations',
    status: 'upcoming',
    desc: 'Expansion to high-speed L2 blockchains, activation of third mine site in Peru, and decentralized collateral lending protocols.',
    milestones: [
      { title: 'Third Mine Concession Activated (Pataz, Peru)', date: 'Q1 2026', done: false },
      { title: 'Multi-Chain Bridge Deployment (Arbitrum / BNB Chain)', date: 'Q1 2026', done: false },
      { title: 'DeFi Money Market Integrations (Gold as Collateral)', date: 'Q2 2026', done: false },
      { title: 'Regulated Institutional Exchange Direct Listing', date: 'Q2 2026', done: false },
    ],
  },
  {
    phase: 'Phase 5',
    period: 'H2 2026+',
    title: 'Global Sovereign Standard & ETF Horizon',
    status: 'upcoming',
    desc: 'Exploring structured gold ETF wrappers, sovereign wealth fund partnerships, and global mineral reserve expansion.',
    milestones: [
      { title: 'Institutional Digital Gold ETF Wrapper Exploration', date: '2026', done: false },
      { title: 'Sovereign Wealth Fund & Central Bank Custody Outreach', date: '2026', done: false },
      { title: 'Tier-1 Jurisdictional Expansion (Australia, Canada Concessions)', date: '2026', done: false },
      { title: 'Continuous Real-Time On-Chain Proof-of-Reserve Cryptographic V2', date: '2026', done: false },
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
