'use client';

import styles from './StatsBar.module.css';

const STATS = [
  { value: '$412M', label: 'Total Concession Valuation', badge: 'Verified' },
  { value: '12,800 kg', label: 'Audited Gold Reserves', badge: '100% Backed' },
  { value: '42.5M', label: 'BKGT Circulating Supply', badge: 'ERC-20' },
  { value: '8,400+', label: 'Global Token Holders', badge: 'On-Chain' },
  { value: '3 Active', label: 'Global Mine Sites', badge: 'Ghana · Peru · KZ' },
  { value: '0 Critical', label: 'CertiK Audit Findings', badge: 'Security A+' },
];

export default function StatsBar() {
  return (
    <section className={styles.bar} aria-label="Live Platform Key Statistics">
      <div className={styles.inner}>
        {/* Seamless 3x duplication for smooth infinite wrap */}
        {[...STATS, ...STATS, ...STATS].map((stat, i) => (
          <div key={i} className={styles.stat}>
            <div className={styles.topRow}>
              <span className={styles.value}>{stat.value}</span>
              {stat.badge && <span className={styles.badge}>{stat.badge}</span>}
            </div>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
