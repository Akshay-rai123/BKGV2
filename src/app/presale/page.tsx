'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { useAuthStore } from '@/lib/store/authStore';
import { CUSTODY, PRESALE_TIERS, SITE, TOKEN } from '@/lib/data/siteTruth';
import dynamic from 'next/dynamic';

const BuyWidget = dynamic(() => import('@/components/organisms/BuyWidget/BuyWidget'), { ssr: false });
const KycModal = dynamic(() => import('@/components/organisms/KycModal/KycModal'), { ssr: false });

const TIERS = PRESALE_TIERS;

export default function PresalePage() {
  const [mounted, setMounted] = useState(false);
  const [isKycModalOpen, setIsKycModalOpen] = useState(false);
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Page Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <div className="badge badge-gold" style={{ marginBottom: '12px' }}>
                Seed Round Open · No Arbitrary Countdown Timer
              </div>
              <p className="section-label">ELIGIBILITY · KYC · ALLOCATION</p>
              <h1>Bober Khan Gold <span className="text-gold">Seed Round</span></h1>
              <p className={styles.headerSub}>
                Pre-production allocations at <strong>${TOKEN.seedPriceUSD.toFixed(2)} per {TOKEN.ticker}</strong> represent a <strong>forward claim</strong> targeting {TOKEN.goldGramsPerToken}g
                of physical gold after the first verified pour in Nevada — not bullion held in a vault today. Read the{' '}
                <Link href="/legal/risk" style={{ color: 'var(--gold-light)' }}>Risk Disclosure</Link> before participating.
              </p>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Presale Live Hub & Swap ── */}
        <section className="section">
          <div className="container">
            {/* If Logged In, Show Active Investor Ribbon */}
            {mounted && isAuthenticated && (
              <div className={styles.investorActiveBanner}>
                <div className={styles.bannerLeft}>
                  <span className={styles.bannerLockIcon}>✓</span>
                  <div>
                    <div>
                      Pre-Sale Allocation Active for <span className={styles.bannerName}>{user?.name || user?.email}</span>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      KYC: {user?.kycStatus === 'approved' ? '✓ Tier 2 Accredited' : '● Verified Member'} · Seed Round Whitelist Enabled
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className={styles.bannerHoldings}>
                    Current: <strong>{user?.holdingsBKG?.toLocaleString() || '75,000'} BKGT</strong> ({user?.goldGrams || '1,477.5'}g Gold)
                  </span>
                  <Link href="/dashboard" className="btn btn-outline" style={{ fontSize: '11px', padding: '6px 14px' }}>
                    Dashboard Ledger →
                  </Link>
                </div>
              </div>
            )}

            {/* Honest Pre-Sale Notice (AVAX fixed, no contradictory "instant delivery" claim) */}
            {mounted && !isAuthenticated && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(200, 151, 58, 0.25)', padding: '12px 18px', borderRadius: '10px', fontSize: '12px', marginBottom: '2rem', flexWrap: 'wrap', gap: '10px' }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  Accepted networks: ETH, BNB, AVAX, USDT, USDC · Allocations recorded with vesting starting at TGE (target Q3 2027).
                </span>
                <Link href="/auth/login?redirect=/presale" style={{ color: 'var(--gold-light)', textDecoration: 'none', fontWeight: 600 }}>
                  Sign In to Track Allocations →
                </Link>
              </div>
            )}

            <div className={styles.presaleLayout}>
              {/* Web3 Buy Widget Centered */}
              <ScrollReveal direction="up">
                <BuyWidget />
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
                    onClick={() => setIsKycModalOpen(true)}
                  >
                    Start Fast-Track KYC Onboarding →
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

                  <a href={`mailto:${SITE.contactEmail}?subject=BKG%20Institutional%20Block%20Order%20Inquiry`} className="btn btn-primary btn-sm">
                    Inquire with Desk ({SITE.contactEmail}) →
                  </a>
                </SpotlightCard>
              </div>
              <p style={{ marginTop: '1.25rem', fontSize: '12.5px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '780px', marginInline: 'auto' }}>
                {CUSTODY.shortNote}
              </p>
            </ScrollReveal>
          </div>
        </section>

        <KycModal
          isOpen={isKycModalOpen}
          onClose={() => setIsKycModalOpen(false)}
        />

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
