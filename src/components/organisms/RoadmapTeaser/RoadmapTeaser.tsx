'use client';

import Link from 'next/link';
import styles from './RoadmapTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { ROADMAP_PHASES } from '@/lib/data/siteTruth';

const MILESTONES = ROADMAP_PHASES.slice(0, 4).map((p) => ({
  phase: `${p.phase} · ${p.period}`,
  title: p.title,
  status: p.status,
  items: p.milestones.slice(0, 3).map((m) => m.title),
}));

export default function RoadmapTeaser() {
  return (
    <section className={`section ${styles.section}`} id="roadmap" aria-labelledby="roadmap-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <div>
              <p className="section-label">DATED TIMELINE</p>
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
