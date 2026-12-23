'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './InvestorHomeHub.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { useAuthStore } from '@/lib/store/authStore';
import { useAccount } from 'wagmi';

export default function InvestorHomeHub() {
  const [mounted, setMounted] = useState(false);
  const { user, isAuthenticated } = useAuthStore();
  const { address } = useAccount();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // LOGGED-IN VIEW: Full Investor Command Center on Landing Page
  if (isAuthenticated && user) {
    const tokens = user.holdingsBKG || 75000;
    const goldGrams = user.goldGrams || (tokens * 0.0197);
    const usdVal = user.usdValue || (tokens * 1.00);
    const estYieldTokens = Math.round(tokens * 0.125);
    const estYieldUSD = (estYieldTokens * 1.00).toFixed(0);
    const activeWallet = address || user.walletAddress || '0x71C8...4e92 (Demo)';

    return (
      <section className={styles.section} aria-label="Investor Command Center">
        <div className="container">
          <ScrollReveal>
            <SpotlightCard className={styles.hubCard} spotlightColor="rgba(200, 151, 58, 0.28)">
              {/* Header Ribbon */}
              <div className={styles.hubHeader}>
                <div className={styles.userCol}>
                  <div className={styles.statusPill}>
                    <span className={styles.greenPulse} />
                    <span>INVESTOR COMMAND CENTER · ACTIVE SESSION</span>
                  </div>
                  <h2 className={styles.welcomeText}>
                    Welcome back, <span className="text-gold">{user.name || user.email.split('@')[0]}</span>
                  </h2>
                  <p className={styles.walletMeta}>
                    Connected: <code>{activeWallet}</code> · KYC Status: <span className={styles.kycTag}>{user.kycStatus === 'approved' ? '✓ Tier 2 Accredited' : '● Verified Member'}</span>
                  </p>
                </div>

                <div className={styles.hubActions}>
                  <Link href="/dashboard" className="btn btn-primary">
                    Launch Investor Dashboard →
                  </Link>
                  <Link href="/presale" className="btn btn-outline">
                    + Top-Up Holdings
                  </Link>
                </div>
              </div>

              {/* 4 Core Holdings Telemetry Cards */}
              <div className={styles.metricsGrid}>
                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>Total BKG Holdings</span>
                  <div className={styles.metricValRow}>
                    <span className={styles.metricValGold}>{tokens.toLocaleString()}</span>
                    <span className={styles.metricUnit}>BKGT</span>
                  </div>
                  <span className={styles.metricSub}>+{user.bonusTokens || 15000} Seed Bonus Tokens</span>
                </div>

                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>Allocated 24K Physical Gold</span>
                  <div className={styles.metricValRow}>
                    <span className={styles.metricVal}>{Number(goldGrams).toFixed(2)}</span>
                    <span className={styles.metricUnit}>Grams</span>
                  </div>
                  <span className={styles.metricSub}>{(Number(goldGrams) / 31.1035).toFixed(2)} troy oz · Taurus (Geneva)</span>
                </div>

                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>Seed Portfolio Value</span>
                  <div className={styles.metricValRow}>
                    <span className={styles.metricVal}>${usdVal.toLocaleString()}</span>
                    <span className={styles.metricUnit}>USD</span>
                  </div>
                  <span className={styles.metricSub}>Est. TGE Listing: ${(tokens * 0.15).toLocaleString()}</span>
                </div>

                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>Mudarabah Annual Yield</span>
                  <div className={styles.metricValRow}>
                    <span className={styles.metricValYield}>+{estYieldTokens.toLocaleString()}</span>
                    <span className={styles.metricUnit}>BKGT</span>
                  </div>
                  <span className={styles.metricSub}>+${estYieldUSD} USD/yr @ 12.5% Mudarabah</span>
                </div>
              </div>

              {/* Unlocked Institutional Quicklinks */}
              <div className={styles.quicklinksBar}>
                <span className={styles.quicklinksLabel}>UNLOCKED INSTITUTIONAL ACCESS:</span>
                <div className={styles.linksRow}>
                  <Link href="/tokenomics" className={styles.quickLink}>
                    📊 Supply Allocations & Vesting
                  </Link>
                  <Link href="/gold-assets" className={styles.quickLink}>
                    ⛏️ Concession Assays & Reserves
                  </Link>
                  <Link href="/certifications" className={styles.quickLink}>
                    📜 Taurus & Gambit Vault Audits
                  </Link>
                  <Link href="/documents" className={styles.quickLink}>
                    📑 SAFT & Master Whitepaper
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  // LOGGED-OUT VIEW: Minimal, Elegant Portal Teaser (Keeps page clean and uncluttered!)
  return (
    <section className={styles.sectionMinimal} aria-label="Accredited Investor Portal">
      <div className="container">
        <ScrollReveal>
          <SpotlightCard className={styles.minimalCard} spotlightColor="rgba(200, 151, 58, 0.18)">
            <div className={styles.minimalContent}>
              <div className={styles.minimalLeft}>
                <span className="badge badge-gold" style={{ marginBottom: '8px' }}>
                  ACCREDITED INVESTOR PORTAL
                </span>
                <h3 className={styles.minimalTitle}>
                  Private Holdings, Concession Telemetry & <span className="text-gold">Mudarabah Yield</span>
                </h3>
                <p className={styles.minimalSub}>
                  Are you an existing token holder or accredited syndicate participant? Sign in to unlock your live BKGT balance, 24K bullion vault certificates, and full geological drill hole assay models.
                </p>
              </div>

              <div className={styles.minimalActions}>
                <Link href="/auth/login" className="btn btn-primary">
                  Sign In to View Holdings →
                </Link>
                <Link href="/presale" className="btn btn-outline">
                  Join Pre-Sale
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
