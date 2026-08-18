'use client';

import Link from 'next/link';
import styles from './RoadmapTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const MILESTONES = [
  {
    phase: 'Phase 1 · Q1–Q2 2025',
    title: 'Foundation & Reserves',
    status: 'complete',
    items: ['Company incorporation & multi-jurisdiction entity', 'Mine concession #1 acquired (Ghana)', 'Auditor agreements signed with Bureau Veritas'],
  },
  {
    phase: 'Phase 2 · Q3 2025',
    title: 'Token Launch & Oracle',
    status: 'complete',
    items: ['Smart contracts audited by CertiK (0 critical)', 'Public sale opening & liquidity provisioning', 'Chainlink decentralized proof-of-reserve oracle'],
  },
  {
    phase: 'Phase 3 · Q4 2025',
    title: 'Platform & Mine Expansion',
    status: 'current',
    items: ['Investor Dashboard launch with Web3 wallet support', 'Second mine site activated (Kazakhstan)', 'First quarterly buyback & deflationary burn'],
  },
  {
    phase: 'Phase 4 · H1 2026',
    title: 'Global Scale & Multi-Chain',
    status: 'upcoming',
    items: ['Third mine site operational (Peru)', 'Multi-chain bridge (BSC / Arbitrum)', 'Institutional commodity fund allocations'],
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
