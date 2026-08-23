'use client';

import Link from 'next/link';
import styles from './RoadmapTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const MILESTONES = [
  {
    phase: 'Phase 1 · 2013–2024',
    title: 'IP Genesis & Industrial Validation',
    status: 'complete',
    items: ['KGHM Polska Miedź validation (>98% efficiency)', 'Osman Patent (WO2015/142160) assigned to Bober Khan', 'Sulbet 77 MPa polymer concrete certified (WAT)'],
  },
  {
    phase: 'Phase 2 · 2025–Q1 2026',
    title: 'Category A US Licence & Patents',
    status: 'complete',
    items: ['Category A exclusive US JV Agreement executed', 'US Utility Patent Application filed (16 Claims)', 'Newcastle Claim $523.95B Inferred Resource update'],
  },
  {
    phase: 'Phase 3 · Q2–Q4 2026',
    title: 'PSV Nevada Commercial Deployment',
    status: 'current',
    items: ['Vander Mine Month 3 cash bridge (100 → 600 TPD)', 'Lincoln 1 Mine underground ramp (20 → 2,000 TPD)', 'Digital Twin on-chain NSR telemetry deployment'],
  },
  {
    phase: 'Phase 4 · 2027',
    title: 'Full Design Scale & Dividend Yield',
    status: 'upcoming',
    items: ['2,600 TPD combined design capacity reached', '$600.1M Year 2 revenue ($295.4M EBITDA)', '128.5% cumulative cash dividend distribution'],
  },
];

export default function RoadmapTeaser() {
  return (
    <section className={`section ${styles.section}`} id="roadmap" aria-labelledby="roadmap-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <div>
              <p className="section-label">// 03 · DEVELOPMENT TIMELINE</p>
              <h2 id="roadmap-heading">
                Ecosystem <span className="text-gold">Milestones</span>
              </h2>
            </div>
            <Link href="/roadmap" className="btn btn-outline">
              Explore Full Roadmap →
            </Link>
          </div>
        </ScrollReveal>

        <div className={styles.timelineGrid}>
          {MILESTONES.map((m, i) => (
            <ScrollReveal key={m.phase} delay={i * 120} direction="up">
              <SpotlightCard
                className={`${styles.milestoneCard} ${styles[m.status]}`}
                spotlightColor={m.status === 'current' ? 'rgba(232, 184, 75, 0.25)' : 'rgba(200, 151, 58, 0.15)'}
              >
                <div className={styles.topRow}>
                  <span className={styles.phaseLabel}>{m.phase}</span>
                  <span
                    className={`badge ${
                      m.status === 'complete'
                        ? 'badge-success'
                        : m.status === 'current'
                        ? 'badge-live'
                        : 'badge-gold'
                    }`}
                  >
                    {m.status === 'complete' ? 'Completed' : m.status === 'current' ? 'Active Sprint' : 'Upcoming'}
                  </span>
                </div>

                <h3 className={styles.milestoneTitle}>{m.title}</h3>

                <ul className={styles.itemList} role="list">
                  {m.items.map((item) => (
                    <li key={item} className={styles.itemRow}>
                      <span className={styles.itemCheck}>
                        {m.status === 'complete' ? '✓' : m.status === 'current' ? '▶' : '○'}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
