'use client';

import styles from './StatsBar.module.css';

const STATS = [
  { value: '0.0197g', label: 'Gold Entitlement Per BKG Token', badge: '100% Backed' },
  { value: '4.0 Billion', label: 'BKG Fixed Total Supply Cap', badge: 'Non-Dilutive' },
  { value: 'MRHB Certified', label: 'Shariah Compliant Mudarabah Architecture', badge: 'Halal Gold' },
  { value: 'Dual-Regulated', label: 'Taurus (FINMA, CH) + Gambit (SC Malaysia)', badge: 'Audited Vaults' },
  { value: '1–25%', label: 'Mudarabah Operational Profit Sharing', badge: 'Gold Yield' },
  { value: '0 Litres', label: 'Water Consumption (EDMSU Dry Process)', badge: 'Zero Water' },
  { value: '0 Tonnes', label: 'Cyanide Used (PCE Electrochemistry)', badge: 'Zero Cyanide' },
  { value: '77 MPa', label: 'Sulbet Polymer Concrete (Exceeds C55)', badge: 'Zero Waste' },
  { value: '$523.95B', label: 'PSV Nevada Concession Asset Base', badge: 'Anchor Mine' },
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
