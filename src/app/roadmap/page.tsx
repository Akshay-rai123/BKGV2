'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { ROADMAP_PHASES } from '@/lib/data/siteTruth';

const PHASES = ROADMAP_PHASES;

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
              <p className="section-label">DATED DEVELOPMENT PLAN</p>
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
