'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TIERS = [
  {
    name: 'Phase 1: Seed Round',
    price: '$0.05',
    min: '$5,000',
    bonus: '+25% Bonus',
    allocation: '400,000,000 BKG',
    status: 'ACTIVE NOW',
    vesting: '10% TGE, 6-Mo Cliff, 18-Mo Linear',
    active: true,
  },
  {
    name: 'Phase 2: Strategic Institutional',
    price: '$0.08',
    min: '$25,000',
    bonus: '+15% Bonus',
    allocation: '450,000,000 BKG',
    status: 'UPCOMING',
    vesting: '15% TGE, 4-Mo Cliff, 14-Mo Linear',
    active: false,
  },
  {
    name: 'Phase 3: Whitelist Pre-Sale',
    price: '$0.11',
    min: '$1,000',
    bonus: '+8% Bonus',
    allocation: '350,000,000 BKG',
    status: 'UPCOMING',
    vesting: '20% TGE, 2-Mo Cliff, 10-Mo Linear',
    active: false,
  },
  {
    name: 'Phase 4: Public TGE Listing',
    price: '$0.15',
    min: '$250',
    bonus: '0% Standard',
    allocation: '200,000,000 BKG',
    status: 'DEC 2026',
    vesting: '100% Unlocked at TGE',
    active: false,
  },
];

const CURRENCIES = [
  { id: 'USDT', name: 'USDT (BNB Chain / ERC-20)', rate: 1 },
  { id: 'USDC', name: 'USDC (Native Multi-Chain)', rate: 1 },
  { id: 'BNB', name: 'BNB (Binance Smart Chain)', rate: 640 },
  { id: 'ETH', name: 'ETH (Ethereum Mainnet)', rate: 3450 },
  { id: 'USD', name: 'USD Bank Wire (OTC / ACH)', rate: 1 },
];

export default function PresalePage() {
  const [selectedCurrency, setSelectedCurrency] = useState('USDT');
  const [inputAmount, setInputAmount] = useState<string>('5000');
  const [showModal, setShowModal] = useState(false);
  const [kycSimulated, setKycSimulated] = useState(false);

  // Countdown timer calculation
  const [timeLeft, setTimeLeft] = useState({ days: 14, hours: 8, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentCurr = CURRENCIES.find((c) => c.id === selectedCurrency) || CURRENCIES[0];
  const numAmount = parseFloat(inputAmount) || 0;
  const usdValue = numAmount * currentCurr.rate;
  const tokenPrice = 0.05; // Seed Round Price
  const baseTokens = Math.floor(usdValue / tokenPrice);
  const bonusTokens = Math.floor(baseTokens * 0.25); // +25% Seed bonus
  const totalTokens = baseTokens + bonusTokens;
  const goldGrams = (totalTokens * 0.0197).toFixed(2);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <div className="badge badge-live" style={{ marginBottom: '12px' }}>
                Phase 1: Seed & Private Round Live · 0.0197g Gold / BKG
              </div>
              <p className="section-label">// OFFICIAL TOKEN PRE-SALE PORTAL</p>
              <h1>BKG Sovereign Gold <span className="text-gold">Pre-Sale</span></h1>
              <p className={styles.headerSub}>
                Acquire institutional-grade, weight-denominated gold tokens backed by physical bullion, Mudarabah yield profit-sharing,
                and dual-regulated vault custody under FINMA (Switzerland) & SC Malaysia.
              </p>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Presale Live Hub & Swap ── */}
        <section className="section">
          <div className="container">
            <div className={styles.presaleLayout}>
              {/* Left Column: Stage & Progress Hub */}
              <ScrollReveal direction="right">
                <SpotlightCard className={styles.stageCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                  <div className={styles.stageHeader}>
                    <div>
                      <span className="badge badge-gold">CURRENT STAGE</span>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginTop: '6px', color: 'var(--ivory)' }}>
                        Phase 1: Seed & Private Round
                      </h2>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-faint)' }}>SEED PRICE</span>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1.4rem', color: 'var(--gold-light)', fontWeight: 600 }}>
                        $0.05 <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>/ BKG</span>
                      </p>
                    </div>
                  </div>

                  {/* Countdown Timer */}
                  <div style={{ marginBottom: '8px', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}>
                    PHASE 1 CLOSES IN:
                  </div>
                  <div className={styles.countdownWrap}>
                    <div className={styles.timeBox}>
                      <span className={styles.timeNum}>{String(timeLeft.days).padStart(2, '0')}</span>
                      <span className={styles.timeLabel}>Days</span>
                    </div>
                    <div className={styles.timeBox}>
                      <span className={styles.timeNum}>{String(timeLeft.hours).padStart(2, '0')}</span>
                      <span className={styles.timeLabel}>Hours</span>
                    </div>
                    <div className={styles.timeBox}>
                      <span className={styles.timeNum}>{String(timeLeft.minutes).padStart(2, '0')}</span>
                      <span className={styles.timeLabel}>Mins</span>
                    </div>
                    <div className={styles.timeBox}>
                      <span className={styles.timeNum}>{String(timeLeft.seconds).padStart(2, '0')}</span>
                      <span className={styles.timeLabel}>Secs</span>
                    </div>
                  </div>

                  {/* Progress Section */}
                  <div className={styles.progressSection}>
                    <div className={styles.progressStats}>
                      <span className={styles.progressRaised}>RAISED: $8,425,000 (33.7%)</span>
                      <span className={styles.progressGoal}>HARD CAP: $25,000,000</span>
                    </div>
                    <div className={styles.progressBarTrack}>
                      <div className={styles.progressBarFill} style={{ width: '33.7%' }} />
                    </div>
                    <div className={styles.progressMilestones}>
                      <span className={styles.softCapPassed}>✓ Soft Cap Passed ($5.0M)</span>
                      <span>168,500,000 BKG Sold</span>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className={styles.highlightsGrid}>
                    <div className={styles.highlightItem}>
                      <span className={styles.hlLabel}>Gold Entitlement</span>
                      <span className={styles.hlVal}>0.0197 g</span>
                      <span className={styles.hlSub}>Per 1 BKG</span>
                    </div>
                    <div className={styles.highlightItem}>
                      <span className={styles.hlLabel}>Seed Bonus</span>
                      <span className={styles.hlVal}>+25% Extra</span>
                      <span className={styles.hlSub}>Auto-applied</span>
                    </div>
                    <div className={styles.highlightItem}>
                      <span className={styles.hlLabel}>Audit Status</span>
                      <span className={styles.hlVal}>CertiK Verified</span>
                      <span className={styles.hlSub}>Dual-Custody</span>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>

              {/* Right Column: Pre-Sale Participation Swap Form */}
              <ScrollReveal direction="left" delay={150}>
                <SpotlightCard className={styles.swapCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                  <h3 className={styles.swapTitle}>Instant Pre-Sale Swap</h3>
                  <p className={styles.swapSub}>Connect your Web3 wallet or pay via bank wire to secure Phase 1 pricing.</p>

                  {/* Currency Selector */}
                  <div className={styles.currencySelector}>
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`${styles.currBtn} ${selectedCurrency === c.id ? styles.currBtnActive : ''}`}
                        onClick={() => setSelectedCurrency(c.id)}
                      >
                        {c.id}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handlePurchase}>
                    <div className={styles.inputGroup}>
                      <div className={styles.inputLabelRow}>
                        <span>YOU PAY ({selectedCurrency}):</span>
                        <span>Min Investment: $5,000 USD</span>
                      </div>
                      <div className={styles.inputWrap}>
                        <input
                          type="number"
                          value={inputAmount}
                          onChange={(e) => setInputAmount(e.target.value)}
                          className={styles.swapInput}
                          min="1"
                          required
                          aria-label="Payment Amount"
                        />
                        <span className={styles.inputTicker}>{selectedCurrency}</span>
                      </div>
                    </div>

                    {/* Calculation Summary */}
                    <div className={styles.calculationBox}>
                      <div className={styles.calcRow}>
                        <span className={styles.calcRowLabel}>USD Equivalent:</span>
                        <span className={styles.calcRowVal}>${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className={styles.calcRow}>
                        <span className={styles.calcRowLabel}>Base Allocation:</span>
                        <span className={styles.calcRowVal}>{baseTokens.toLocaleString()} BKG</span>
                      </div>
                      <div className={styles.calcRow}>
                        <span className={styles.calcRowLabel}>Seed Phase Bonus (+25%):</span>
                        <span className={styles.calcRowValGold}>+{bonusTokens.toLocaleString()} BKG</span>
                      </div>
                      <div className={styles.calcRow} style={{ borderTop: '1px solid var(--line)', paddingTop: '6px' }}>
                        <span className={styles.calcRowLabel} style={{ fontWeight: 600, color: 'var(--ivory)' }}>Total BKG Received:</span>
                        <span className={styles.calcRowValGold} style={{ fontSize: '1.05rem' }}>{totalTokens.toLocaleString()} BKG</span>
                      </div>
                      <div className={styles.calcRow}>
                        <span className={styles.calcRowLabel}>Physical Gold Entitlement:</span>
                        <span className={styles.calcRowVal}>{goldGrams} Grams Pure Gold</span>
                      </div>
                    </div>

                    <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`}>
                      Participate in Pre-Sale →
                    </button>
                  </form>

                  <div className={styles.guaranteeNote}>
                    <span>🔒 Secured by Taurus FINMA Vault & CertiK Multi-Sig</span>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 4-Tier Presale Structure Matrix ── */}
        <section className="section" style={{ background: 'var(--surface-raised)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
          <div className="container">
            <ScrollReveal>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <p className="section-label">// STRUCTURED ROUNDS</p>
                <h2>Pre-Sale Pricing & <span className="text-gold">Vesting Schedule</span></h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '640px', margin: '8px auto 0' }}>
                  Early institutional and private participants benefit from preferential pricing and significant token bonuses.
                </p>
              </div>

              <div className={styles.tiersGrid}>
                {TIERS.map((t, idx) => (
                  <SpotlightCard
                    key={t.name}
                    className={`${styles.tierCard} ${t.active ? styles.tierActive : ''}`}
                    spotlightColor="rgba(200, 151, 58, 0.18)"
                  >
                    <div className={styles.tierBadgeRow}>
                      <span className={`badge ${t.active ? 'badge-live' : 'badge-gold'}`}>{t.status}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--gold-light)', fontWeight: 600 }}>{t.bonus}</span>
                    </div>

                    <h3 className={styles.tierName}>{t.name}</h3>
                    <div className={styles.tierPrice}>{t.price} <span style={{ fontSize: '11px', color: 'var(--text-faint)' }}>/ token</span></div>

                    <div className={styles.tierDetails}>
                      <div className={styles.tierRow}>
                        <span className={styles.tierLabel}>Min Ticket:</span>
                        <span className={styles.tierVal}>{t.min}</span>
                      </div>
                      <div className={styles.tierRow}>
                        <span className={styles.tierLabel}>Round Pool:</span>
                        <span className={styles.tierVal}>{t.allocation}</span>
                      </div>
                      <div className={styles.tierRow}>
                        <span className={styles.tierLabel}>Vesting Terms:</span>
                        <span className={styles.tierVal} style={{ textAlign: 'right' }}>{t.vesting}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── KYC & Institutional Block Orders (OTC) ── */}
        <section className="section">
          <div className="container">
            <ScrollReveal>
              <div className={styles.institutionalSection}>
                {/* KYC Verification Box */}
                <SpotlightCard className={styles.kycCard} spotlightColor="rgba(200, 151, 58, 0.15)">
                  <span className="badge badge-gold" style={{ marginBottom: '10px' }}>SUMSUB COMPLIANCE GATEWAY</span>
                  <h3 className={styles.cardHeading}>Institutional KYC & Accreditation</h3>
                  <p className={styles.cardText}>
                    In compliance with Singapore DASP, FINMA, and international AML requirements, token issuance requires verified accreditation for allocations exceeding $10,000 USD.
                  </p>

                  <div className={styles.statusChecklist}>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Passport & National ID Verification (Sumsub Automated Gateway)</span>
                    </div>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Global Sanctions & PEP Screening (OFAC, EU, UN, MAS)</span>
                    </div>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Automated SAFT Agreement & Digital Sukuk Certificate Generation</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setKycSimulated(true)}
                  >
                    {kycSimulated ? '✓ Accreditation Verified (Demo)' : 'Start Fast-Track KYC Onboarding →'}
                  </button>
                </SpotlightCard>

                {/* Institutional OTC Block Orders */}
                <SpotlightCard className={styles.otcCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                  <span className="badge badge-live" style={{ marginBottom: '10px' }}>CONCIERGE DESK · $100K+</span>
                  <h3 className={styles.cardHeading}>Institutional OTC Block Trading</h3>
                  <p className={styles.cardText}>
                    Family offices, sovereign wealth funds, and commodity desks can execute bespoke block allocations with dedicated custodial escrow under Taurus FINMA (Geneva).
                  </p>

                  <div className={styles.statusChecklist}>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Direct USD / EUR / CHF / AED Bank Wire Settlement</span>
                    </div>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Custom Mudarabah Profit Distribution Terms & Vault Segregation</span>
                    </div>
                    <div className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      <span>Dedicated Senior Partner Advisory from BKWH Leadership</span>
                    </div>
                  </div>

                  <a href="mailto:institutional@bkwh.com?subject=BKG%20Institutional%20Block%20Order%20Inquiry" className="btn btn-primary btn-sm">
                    Inquire with OTC Concierge Desk →
                  </a>
                </SpotlightCard>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Confirmation Modal ── */}
        {showModal && (
          <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>Pre-Sale Allocation Voucher</h3>
                <button type="button" className={styles.modalClose} onClick={() => setShowModal(false)} aria-label="Close modal">
                  ✕
                </button>
              </div>

              <p style={{ color: 'var(--text)', fontSize: '0.9rem', marginBottom: '16px' }}>
                Your Phase 1 Seed Round allocation has been provisioned on the Binance Smart Chain (BSC) & Ethereum presale gateway.
              </p>

              <div className={styles.voucherBox}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-faint)' }}>ALLOCATION AMOUNT:</span>
                  <span style={{ color: 'var(--gold-light)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{totalTokens.toLocaleString()} BKG</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-faint)' }}>PAYMENT TOTAL:</span>
                  <span style={{ color: 'var(--ivory)', fontWeight: 500, fontFamily: 'var(--font-mono)' }}>${usdValue.toLocaleString()} ({inputAmount} {selectedCurrency})</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-faint)' }}>GOLD ENTITLEMENT:</span>
                  <span style={{ color: 'var(--ivory)', fontWeight: 500, fontFamily: 'var(--font-mono)' }}>{goldGrams} Grams 24K Physical Gold</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: 'var(--text-faint)' }}>CUSTODIAN ESCROW:</span>
                  <span style={{ color: 'var(--success)', fontWeight: 500, fontFamily: 'var(--font-mono)' }}>Taurus FINMA / Geneva Vault</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowModal(false)}>
                  Close
                </button>
                <Link href="/dashboard" className="btn btn-primary btn-sm">
                  Go to Investor Dashboard →
                </Link>
              </div>
            </div>
          </div>
        )}

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
