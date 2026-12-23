'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './NarrativeSection.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { useGoldPrice } from '@/lib/hooks/useGoldPrice';
import { GLOSSARY, SITE, TOKEN } from '@/lib/data/siteTruth';

const FIVE_BEATS = [
  {
    num: '01',
    tag: 'THE PROBLEM',
    title: 'Conventional gold mining poisons water and leaves toxic dams',
    body: 'Most industrial gold mines pump millions of litres of water, leach ore with sodium cyanide, and store heavy-metal sludge behind earthen tailings dams that threaten nearby rivers and communities.',
  },
  {
    num: '02',
    tag: 'THE BREAKTHROUGH',
    title: 'Cyanide-free, water-free extraction — validated in pilot tests',
    body: 'Our licensed process combines dry magnetic separation (zero water), electrochemical refining using gentler thiourea/glycine reagents (zero cyanide), and polymer concrete that locks crushed rock into solid blocks. Prior industrial tests include KGHM Polska Miedź (2013) and ENAMI Chile (2020), plus WAT Warsaw concrete lab testing (77 MPa sample strength).',
  },
  {
    num: '03',
    tag: 'THE MINE',
    title: 'PSV Nevada starts small before scaling up',
    body: 'The US operating partner, PSV Nevada Mining Corp., plans to start with a 100-tonnes-per-day (TPD) surface pilot at the Vander site (targeted Q2 2027) before evaluating staged expansion toward a long-term 2,600 TPD design goal. Earlier internal valuation memos are spot-price desk notes only — not proven mineral reserves. Note: the 2019 NI 43-101 report in our Vault covers a separate claim in Mexico (Caneca), not Nevada.',
  },
  {
    num: '04',
    tag: 'YOUR PART',
    title: 'A forward claim today — physical gold backing only after first pour',
    body: 'At $1.00 per BKG in the Seed Round, you are buying a pre-production forward claim on future gold output, not bullion sitting in a vault today. That pre-production execution risk is why $1.00 is below the spot market value of 0.0197g of gold. Target 1:1 vaulted backing activates only after verified gold is poured and deposited with third-party custodians.',
  },
  {
    num: '05',
    tag: 'ONE NEXT STEP',
    title: 'Check eligibility, complete KYC, then review the pre-sale',
    body: 'Read the Risk Disclosure and 3-page Whitepaper Summary first. When ready, review eligibility rules, complete KYC verification, and view the live Seed Round terms — with no fake countdown timer.',
  },
];

export default function NarrativeSection() {
  const [tokenAmount, setTokenAmount] = useState<number>(5000);
  const { pricePerGram, nominalPrice } = useGoldPrice();

  const handleTokenChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setTokenAmount(Math.max(1000, Math.min(100000, num)));
  };

  const gramsPerToken = TOKEN.goldGramsPerToken;
  const seedCostUSD = tokenAmount * TOKEN.seedPriceUSD;
  const currentNominal = nominalPrice || (pricePerGram ? pricePerGram * gramsPerToken : 0);
  const totalGrams = (tokenAmount * gramsPerToken).toFixed(2);
  const totalOunces = (parseFloat(totalGrams) / 31.1035).toFixed(3);
  const postPourSpotRef = currentNominal
    ? (tokenAmount * currentNominal).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : 'Live price loading';

  return (
    <section className={`section ${styles.narrative}`} id="how-it-works" aria-labelledby="narrative-heading">
      <div className="container">
        {/* ── Section Header ── */}
        <ScrollReveal>
          <div className={styles.headerBlock}>
            <p className="section-label">HOW IT WORKS · FIVE-STEP STORY</p>
            <h2 id="narrative-heading" className={styles.heading}>
              From Toxic Mining to <span className="text-gold">Cyanide-Free Gold</span>
            </h2>
            <p className={styles.lead}>
              Before you look at charts or tokenomics, here is the plain-English story: what problem we are solving, what is actually built or tested today,
              and what you own as a buyer as of {SITE.dataAsOf}.
            </p>
          </div>
        </ScrollReveal>

        {/* ── Main 2-Column Content ── */}
        <div className={styles.layout}>
          {/* Left: Five-Beat Narrative */}
          <div className={styles.pillars}>
            {FIVE_BEATS.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 70} direction="up">
                <SpotlightCard className={styles.pillarCard} spotlightColor="rgba(200, 151, 58, 0.16)">
                  <div className={styles.pillarHeader}>
                    <span className={styles.pillarNum}>{p.num}</span>
                    <div>
                      <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: 'var(--gold-light)', marginBottom: '2px' }}>
                        {p.tag}
                      </span>
                      <h3 className={styles.pillarTitle}>{p.title}</h3>
                    </div>
                  </div>
                  <p className={styles.pillarBody}>{p.body}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Right: Interactive Forward-Claim Calculator + Today vs Post-Pour */}
          <ScrollReveal delay={120} direction="left">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <SpotlightCard className={styles.calcCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                <div className={styles.calcTop}>
                  <div className={styles.calcTitleRow}>
                    <span className={styles.calcBadge}>Forward-Claim Estimator</span>
                    <span className={styles.calcLive}>Pre-Production</span>
                  </div>
                  <h3 className={styles.calcHeading}>What does $1.00 / BKG mean?</h3>
                  <p className={styles.calcSub}>
                    Compare your Seed Round entry cost today against the <strong>post-pour target</strong> gold mass (0.0197g per BKG at live spot prices).
                  </p>
                </div>

                <div className={styles.sliderSection}>
                  <div className={styles.sliderLabelRow}>
                    <span className={styles.sliderLabel}>Seed Allocation</span>
                    <span className={styles.sliderValue}>{tokenAmount.toLocaleString('en-US')} BKG</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="100000"
                    step="1000"
                    value={tokenAmount}
                    onChange={(e) => handleTokenChange(Number(e.target.value))}
                    className={styles.rangeInput}
                    aria-label="BKG Token Amount Slider"
                  />
                  <div className={styles.sliderTicks}>
                    <span>1,000 BKG</span>
                    <span>50,000 BKG</span>
                    <span>100,000 BKG</span>
                  </div>
                </div>

                <div className={styles.calcResults}>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Seed Cost Today ($1/BKG)</span>
                    <span className={styles.resultNumber}>${seedCostUSD.toLocaleString('en-US')}</span>
                    <span className={styles.resultSub}>Forward claim (pre-pour)</span>
                  </div>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Target Gold After Pour</span>
                    <span className={styles.resultNumber}>{totalGrams} g</span>
                    <span className={styles.resultSub}>≈ {totalOunces} troy oz · Ref: {currentNominal ? `$${postPourSpotRef}` : postPourSpotRef}</span>
                  </div>
                </div>

                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.55, marginTop: '12px' }}>
                  Why the gap? Because the mine has not poured commercial gold yet. This discount reflects real execution, permitting, and timeline risk — not guaranteed profit.
                </p>

                <div className={styles.calcFooter}>
                  <Link href="/presale" className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: '8px' }}>
                    Check eligibility &amp; view Seed Round →
                  </Link>
                  <Link href="/legal/risk" className="btn btn-outline btn-sm" style={{ width: '100%', marginTop: '8px' }}>
                    Read Risk Disclosure
                  </Link>
                </div>
              </SpotlightCard>

              {/* Today vs After Production Card (S2) */}
              <SpotlightCard className={styles.calcCard} spotlightColor="rgba(200, 151, 58, 0.14)">
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--ivory)', marginBottom: '12px' }}>
                  Today vs. After First Verified Pour
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: 'var(--text)', lineHeight: 1.55 }}>
                  <div>
                    <strong style={{ color: 'var(--gold-light)' }}>Today (Pre-Production · {SITE.dataAsOf}):</strong>{' '}
                    You hold a recorded allocation / forward claim subject to vesting starting at TGE (planned Q3 2027). Zero vaulted bullion is claimed as active backing yet.
                  </div>
                  <div style={{ borderTop: '1px solid var(--line)', paddingTop: '12px' }}>
                    <strong style={{ color: 'var(--success)' }}>After First Verified Pour (Target Q2 2027):</strong>{' '}
                    Verified bullion deposited with third-party custodians activates the target 1:1 backing of 0.0197g gold per BKG, proof-of-reserve reporting, and eligible Mudarabah profit-sharing (variable, never guaranteed).
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Plain-English Glossary (S4) ── */}
        <ScrollReveal delay={150}>
          <div className={styles.proofMatrix}>
            <p className={styles.proofTitle}>PLAIN-ENGLISH GLOSSARY — TECHNICAL TERMS DEFINED</p>
            <div className={styles.proofGrid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '14px' }}>
              {GLOSSARY.map((item) => (
                <div key={item.term} style={{ textAlign: 'left', padding: '12px 14px', background: 'var(--surface-raised)', border: '1px solid var(--line)', borderRadius: '6px' }}>
                  <strong style={{ display: 'block', color: 'var(--gold-light)', fontSize: '13px', marginBottom: '4px' }}>
                    {item.term}
                  </strong>
                  <span style={{ color: 'var(--text)', fontSize: '12.5px', lineHeight: 1.5, display: 'block' }}>
                    {item.definition}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
