'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './NarrativeSection.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const PILLARS = [
  {
    num: '01',
    title: 'Zero Water — EDMSU Dry Separation',
    body: 'Electrodynamic Magnetic Separation operates 100% dry at 50 tonnes/hour with twin counter-rotating rotors at 3,000 RPM. Consumes just 15 kW per 50 t/h with zero freshwater intake and zero effluent.',
  },
  {
    num: '02',
    title: 'Zero Cyanide — PCE Electrochemistry',
    body: 'Potential-Controlled Electrolysis replaces lethal cyanide with thiourea/glycine reagents. Delivers 88–94% recovery from refractory ores (vs. 45–65% with cyanide) and 99.99% ASTM B562 Grade 1 purity.',
  },
  {
    num: '03',
    title: 'Zero Waste — Sulbet 77 MPa Concrete',
    body: 'Patented Molecular Lock physically immobilizes 100% of process tailings into certified bridge-grade polymer concrete in 1–2 hours. Eliminates toxic tailings dams and converts waste into secondary revenue.',
  },
];

const PROOF_PARTNERS = [
  'US Utility Patent Application (16 Claims)',
  'KGHM Polska Miedź Industrial Validation',
  'ENAMI Chile 2020 Validation',
  'WAT Tested 77 MPa (Exceeds C55 Concrete)',
  'Osman Patent WO2015/142160 (Digital Twin)',
  'Category A Exclusive USA Licence (PSV Nevada)',
];

export default function NarrativeSection() {
  const [tokenAmount, setTokenAmount] = useState<number>(5000);

  const handleTokenChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setTokenAmount(Math.max(500, Math.min(100000, num)));
  };

  const goldPricePerGram = 141.46; // $4,400 / 31.1035g (August 2026 Spot)
  const gramsPerToken = 0.0436;
  const totalGrams = (tokenAmount * gramsPerToken).toFixed(2);
  const totalOunces = (parseFloat(totalGrams) / 31.1035).toFixed(3);
  const totalUsdValue = (parseFloat(totalOunces) * 4400).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className={`section ${styles.narrative}`} id="about" aria-labelledby="narrative-heading">
      <div className="container">
        {/* ── Section Header ── */}
        <ScrollReveal>
          <div className={styles.headerBlock}>
            <p className="section-label">// 01 · 3ZERO ECOMINING™ PARADIGM</p>
            <h2 id="narrative-heading" className={styles.heading}>
              The Closed-Loop <span className="text-gold">Total Integrated Recovery</span> System
            </h2>
            <p className={styles.lead}>
              Conventional mining relies on cyanide leaching, millions of litres of water, and catastrophic tailings dams.
              BKW Tech’s 3Zero EcoMining platform replaces this outdated paradigm with a closed-loop, zero-emission circuit.
            </p>
          </div>
        </ScrollReveal>

        {/* ── Main 2-Column Content ── */}
        <div className={styles.layout}>
          {/* Left: Pillar Cards */}
          <div className={styles.pillars}>
            {PILLARS.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 120} direction="up">
                <SpotlightCard className={styles.pillarCard} spotlightColor="rgba(200, 151, 58, 0.18)">
                  <div className={styles.pillarHeader}>
                    <span className={styles.pillarNum}>{p.num}</span>
                    <h3 className={styles.pillarTitle}>{p.title}</h3>
                  </div>
                  <p className={styles.pillarBody}>{p.body}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Right: Interactive Gold Backing Calculator */}
          <ScrollReveal delay={200} direction="left">
            <SpotlightCard className={styles.calcCard} spotlightColor="rgba(232, 184, 75, 0.22)">
              <div className={styles.calcTop}>
                <div className={styles.calcTitleRow}>
                  <span className={styles.calcBadge}>Interactive Simulator</span>
                  <span className={styles.calcLive}>● Live Peg</span>
                </div>
                <h3 className={styles.calcHeading}>Calculate Your Gold Backing</h3>
                <p className={styles.calcSub}>
                  Simulate your BKG holding to calculate the exact physical gold mass and current bullion value.
                </p>
              </div>

              {/* Slider Input */}
              <div className={styles.sliderSection}>
                <div className={styles.sliderLabelRow}>
                  <span className={styles.sliderLabel}>Holding Amount</span>
                  <span className={styles.sliderValue}>{tokenAmount.toLocaleString('en-US')} BKG</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={tokenAmount}
                  onChange={(e) => handleTokenChange(Number(e.target.value))}
                  className={styles.rangeInput}
                  aria-label="BKG Token Amount Slider"
                />
                <div className={styles.sliderTicks}>
                  <span>500 BKG</span>
                  <span>50,000 BKG</span>
                  <span>100,000 BKG</span>
                </div>
              </div>

              {/* Real-time Calculation Results */}
              <div className={styles.calcResults}>
                <div className={styles.resultBox}>
                  <span className={styles.resultLabel}>Physical Gold Mass</span>
                  <span className={styles.resultNumber}>{totalGrams} g</span>
                  <span className={styles.resultSub}>≈ {totalOunces} troy oz</span>
                </div>
                <div className={styles.resultBox}>
                  <span className={styles.resultLabel}>Estimated Asset Value</span>
                  <span className={styles.resultNumber}>${totalUsdValue}</span>
                  <span className={styles.resultSub}>Based on $2.847 / BKG</span>
                </div>
              </div>

              {/* Proof footer */}
              <div className={styles.calcFooter}>
                <div className={styles.calcProofItem}>
                  <span className={styles.calcProofDot} />
                  <span>Vault Allocation: <strong>Direct Claim</strong></span>
                </div>
                <Link href="/gold-assets" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '12px' }}>
                  Verify Reserve Audit Trail →
                </Link>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>

        {/* ── Institutional Proof Matrix ── */}
        <ScrollReveal delay={300}>
          <div className={styles.proofMatrix}>
            <p className={styles.proofTitle}>INSTITUTIONAL GRADE STANDARDS & COMPLIANCE</p>
            <div className={styles.proofGrid}>
              {PROOF_PARTNERS.map((partner) => (
                <div key={partner} className={styles.proofItem}>
                  <span className={styles.proofCheck}>✓</span>
                  <span>{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
