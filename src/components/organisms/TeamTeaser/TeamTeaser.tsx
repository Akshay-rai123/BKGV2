'use client';

import Link from 'next/link';
import styles from './TeamTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TEAM = [
  {
    name: 'Bober Khan',
    role: 'Founder & Group Chairman',
    bio: 'Chairman of Bober Khan Wealth Holdings (BKWH). Architect of the 3Zero EcoMining platform and assignee of the Osman Digital Twin Patent (WO2015/142160).',
    initials: 'BK',
  },
  {
    name: 'Michał Gieroń',
    role: 'Chief Inventor & Technology Licensor',
    bio: 'Pioneer in Potential-Controlled Electrolysis (PCE) and electrochemical metallurgy. Founder of NANO TECH SP Z O O and PCE Brain Trust (Poland).',
    initials: 'MG',
  },
  {
    name: 'BKW Tech Engineering',
    role: 'Metallurgical Technology Division',
    bio: 'Engineering consortium overseeing the containerized deployment of EDMSU dry separation, PCE refineries, and Sulbet polymer concrete units.',
    initials: 'BT',
  },
  {
    name: 'PSV Nevada Leadership',
    role: 'Nevada Project Operator',
    bio: 'Operational leadership team driving the Vander and Lincoln 1 mines from 100 TPD to 2,600 TPD design throughput under US GAAP rigor.',
    initials: 'PN',
  },
];

export default function TeamTeaser() {
  return (
    <section className={`section ${styles.section}`} id="team" aria-labelledby="team-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <p className="section-label">// 04 · PROPRIETARY IP & LEADERSHIP</p>
            <h2 id="team-heading">
              The Innovators Behind <span className="text-gold">3Zero EcoMining™</span>
            </h2>
            <p className={styles.sub}>
              Uniting world-class electrochemical inventors, institutional resource asset managers,
              and operational mining engineers across Singapore, Poland, and the United States.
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
