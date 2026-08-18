'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './NarrativeSection.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const PILLARS = [
  {
    num: '01',
    title: 'Real Gold. Active Mines.',
    body: 'BKG owns direct mining concessions across Ghana, Kazakhstan, and Peru. Independent global auditors inspect reserves quarterly, creating an immutable on-chain chain of custody.',
  },
  {
    num: '02',
    title: '1 BKGT = Verifiable Gold Claim',
    body: 'Every token minted is backed 1:1 by physical, vaulted gold bullion. Live backing ratios and reserve hashes are broadcast transparently to Ethereum via decentralized oracles.',
  },
  {
    num: '03',
    title: 'Institutional-Grade Custody',
    body: 'Regulated institutional vaulting partners with multi-signature governance, automated buyback & burn mechanics, and full legal recourse for institutional holders.',
  },
];

const PROOF_PARTNERS = [
  'Chainlink Decentralized Oracle',
  'Bureau Veritas Physical Audits',
  'SGS Global Inspection',
  'CertiK Smart Contract Verified',
  'Fireblocks Institutional Custody',
  'ISO 27001 Security Standard',
];

export default function NarrativeSection() {
  const [tokenAmount, setTokenAmount] = useState<number>(5000);
  const goldPricePerGram = 65.32; // USD approx
  const gramsPerToken = 0.0436; // 12,800 kg / 100M tokens approx ratio
  const totalGrams = (tokenAmount * gramsPerToken).toFixed(2);
  const totalOunces = (parseFloat(totalGrams) / 31.1035).toFixed(3);
  const totalUsdValue = (tokenAmount * 2.847).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className={`section ${styles.narrative}`} id="about" aria-labelledby="narrative-heading">
      <div className="container">
        {/* ── Section Header ── */}
        <ScrollReveal>
          <div className={styles.headerBlock}>
            <p className="section-label">// 01 · INSTITUTIONAL ARCHITECTURE</p>
            <h2 id="narrative-heading" className={styles.heading}>
              The Bridge Between <span className="text-gold">Physical Gold</span> and Digital Finance
            </h2>
            <p className={styles.lead}>
              For millennia, gold has anchored global wealth. BKG makes physical gold programmable,
              liquid, and verifiable on the blockchain without sacrificing the sovereign security of vaulted hard assets.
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
                  Simulate your BKGT holding to calculate the exact physical gold mass and current bullion value.
                </p>
              </div>

              {/* Slider Input */}
              <div className={styles.sliderSection}>
                <div className={styles.sliderLabelRow}>
                  <span className={styles.sliderLabel}>Holding Amount</span>
                  <span className={styles.sliderValue}>{tokenAmount.toLocaleString('en-US')} BKGT</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={tokenAmount}
                  onChange={(e) => setTokenAmount(Number(e.target.value))}
                  className={styles.rangeInput}
                  aria-label="BKGT Token Amount Slider"
                />
                <div className={styles.sliderTicks}>
                  <span>500 BKGT</span>
                  <span>50,000 BKGT</span>
                  <span>100,000 BKGT</span>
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
                  <span className={styles.resultSub}>Based on $2.847 / BKGT</span>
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
