'use client';

import Link from 'next/link';
import styles from './TeamTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TEAM = [
  {
    name: 'Alexander Reid',
    role: 'Chief Executive Officer',
    bio: '20+ years in natural resource investment and gold mining operations across Ghana, Kazakhstan, and Peru.',
    initials: 'AR',
  },
  {
    name: 'Dr. Nadia Okonkwo',
    role: 'Chief Financial Officer',
    bio: 'Former institutional fund manager with $2B+ AUM across hard commodities and emerging market sovereign debt.',
    initials: 'NO',
  },
  {
    name: 'James Thornton',
    role: 'Chief Technology Officer',
    bio: 'Veteran blockchain architect with prior protocol builds across decentralized custody and Ethereum scaling.',
    initials: 'JT',
  },
  {
    name: 'Sofia Méndez',
    role: 'Head of Compliance',
    bio: 'Regulatory specialist with deep expertise in digital asset frameworks and European DASP compliance.',
    initials: 'SM',
  },
];

export default function TeamTeaser() {
  return (
    <section className={`section ${styles.section}`} id="team" aria-labelledby="team-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <p className="section-label">// 04 · INSTITUTIONAL PEDIGREE</p>
            <h2 id="team-heading">
              The Leadership Behind <span className="text-gold">BKG</span>
            </h2>
            <p className={styles.sub}>
              Decades of combined institutional excellence in mining concessions, commodity finance,
              smart contract engineering, and international regulatory compliance.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {TEAM.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 100} direction="up">
              <SpotlightCard className={styles.card} spotlightColor="rgba(200, 151, 58, 0.18)">
                <div className={styles.avatarWrapper}>
                  <div className={styles.avatarCrest}>
                    <span>{member.initials}</span>
                  </div>
                  <div className={styles.avatarGlow} aria-hidden="true" />
                </div>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
                <p className={styles.bio}>{member.bio}</p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className={styles.cta}>
            <Link href="/team" className="btn btn-outline btn-lg">
              Meet the Full Team & Advisory Board →
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
