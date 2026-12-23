'use client';

import { useState } from 'react';
import styles from './StatsBar.module.css';

const STATS = [
  { value: '0 Litres', label: 'Process water (dry magnetic separation)', badge: 'Zero Water' },
  { value: '0 Tonnes', label: 'Cyanide used (electrochemical recovery)', badge: 'Zero Cyanide' },
  { value: '0.0197g', label: 'Target gold per BKG after first pour', badge: 'Forward Claim' },
  { value: '4.0B Cap', label: 'Fixed maximum token supply', badge: 'No Inflation' },
  { value: '100 TPD', label: 'Initial Nevada pilot target (2027)', badge: 'Staged Ramp' },
  { value: '77 MPa', label: 'Sulbet sample test strength (WAT lab)', badge: 'Lab Result' },
  { value: 'KGHM · ENAMI', label: '2013 & 2020 industrial pilot tests', badge: 'Prior Tests' },
];

export default function StatsBar() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.bar} aria-label="Key project facts">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className={styles.pauseBtn}
        aria-pressed={paused}
        aria-label={paused ? 'Resume scrolling ticker' : 'Pause scrolling ticker'}
      >
        {paused ? 'Play' : 'Pause'}
      </button>

      <div className={`${styles.inner} ${paused ? styles.paused : ''}`}>
        {/* Accessible single copy */}
        {STATS.map((stat) => (
          <div key={`primary-${stat.value}`} className={styles.stat}>
            <div className={styles.topRow}>
              <span className={styles.value}>{stat.value}</span>
              {stat.badge && <span className={styles.badge}>{stat.badge}</span>}
            </div>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}

        {/* Seamless visual-only copies hidden from screen readers (V4) */}
        {[1, 2].map((dup) => (
          <div key={`dup-${dup}`} className={styles.dupGroup} aria-hidden="true">
            {STATS.map((stat) => (
              <div key={`dup-${dup}-${stat.value}`} className={styles.stat}>
                <div className={styles.topRow}>
                  <span className={styles.value}>{stat.value}</span>
                  {stat.badge && <span className={styles.badge}>{stat.badge}</span>}
                </div>
                <span className={styles.label}>{stat.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
