'use client';

import styles from './StatsBar.module.css';

const STATS = [
  { value: '0 Litres', label: 'Water Consumption (EDMSU Dry Process)', badge: 'Zero Water' },
  { value: '0 Tonnes', label: 'Cyanide Used (PCE Electrochemistry)', badge: 'Zero Cyanide' },
  { value: '77 MPa', label: 'Sulbet Concrete (Exceeds C55 Standard)', badge: 'Zero Waste' },
  { value: '99.99%', label: 'Gold Purity (ASTM B562 Grade 1)', badge: 'High Purity' },
  { value: '88–94%', label: 'Refractory Ore Gold Recovery', badge: 'vs 45–65% Cyanide' },
  { value: '$600.1M', label: 'Year 2 GAAP Projected Revenue', badge: 'GAAP Model v3.0d' },
  { value: '128.5%', label: '24-Mo Cumulative Investor Yield', badge: '40% Semi-Annual' },
  { value: '$523.95B', label: 'Newcastle Gross In-Situ Resource', badge: 'August 2026 Spot' },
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
