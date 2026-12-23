'use client';

import Link from 'next/link';
import styles from './TeamTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TEAM = [
  {
    name: 'Bober Khan',
    role: 'Founder & Group Chairman · Individual',
    bio: 'Chairman of Bober Khan Wealth Holdings Pte. Ltd. (UEN 202430326M) and assignee of the Digital Twin patent (WO2015/142160). Verified headshot & profile pending.',
    initials: 'BK',
  },
  {
    name: 'Michał Gieroń',
    role: 'Chief Inventor & Licensor · Individual',
    bio: 'Lead inventor of the electrochemical extraction process and founder of NANO TECH SP Z O O (Poland). Verified headshot & profile pending.',
    initials: 'MG',
  },
  {
    name: 'BKW Tech Pte Ltd',
    role: 'Technology Division · Company',
    bio: 'Engineering entity overseeing modular dry-separation units, electrochemical refineries, and tailings-concrete deployment.',
    initials: 'BT',
  },
  {
    name: 'PSV Nevada Mining Corp.',
    role: 'US Operating Partner · Company',
    bio: 'Nevada project operator responsible for permitting and staged pilot commissioning (100 TPD target prior to expansion).',
    initials: 'PN',
  },
];

export default function TeamTeaser() {
  return (
    <section className={`section ${styles.section}`} id="team" aria-labelledby="team-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <p className="section-label">PEOPLE &amp; OPERATING PARTNERS</p>
            <h2 id="team-heading">
              Who Is Behind <span className="text-gold">Bober Khan Gold</span>
            </h2>
            <p className={styles.sub}>
              We distinguish clearly between named individuals and corporate operating partners. Full bios, photos, and verified profiles are being prepared for publication.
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
