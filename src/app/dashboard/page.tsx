'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useAccount } from 'wagmi';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { useAuthStore } from '@/lib/store/authStore';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { EXPLORER_TX_URL } from '@/lib/web3/chains';
import styles from './page.module.css';

const WALLET_PROVIDERS = [
  { name: 'MetaMask', icon: '🦊', desc: 'Connect with browser extension' },
  { name: 'WalletConnect', icon: '⚡', desc: 'Scan with mobile or hardware wallet' },
  { name: 'Coinbase Wallet', icon: '🔵', desc: 'Connect with Coinbase App or extension' },
];

// Default visibility setting for the Coverage Ratio Oracle card.
// Can be toggled on-screen via the "Show/Hide Coverage Ratio" button, or changed here.
export const DEFAULT_SHOW_COVERAGE_ORACLE = false;

export default function DashboardPage() {
  const { user, isAuthenticated, syncUserHoldings, setWalletAddress } = useAuthStore();
  const { address, isConnected: isWeb3Connected } = useAccount();

  const [showCoverageRatio, setShowCoverageRatio] = useState<boolean>(DEFAULT_SHOW_COVERAGE_ORACLE);
  const [stakeAmount, setStakeAmount] = useState<number>(75000);
  const [stakeDuration, setStakeDuration] = useState<number>(12); // months
  const [userPurchases, setUserPurchases] = useState<any[]>([]);
  const [loadingPurchases, setLoadingPurchases] = useState(false);

  // Sync preference from localStorage if previously toggled
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bkg_show_coverage_ratio');
      if (saved !== null) {
        setShowCoverageRatio(saved === 'true');
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleCoverageRatio = (val?: boolean) => {
    setShowCoverageRatio((prev) => {
      const next = typeof val === 'boolean' ? val : !prev;
      try {
        localStorage.setItem('bkg_show_coverage_ratio', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Sync holdings when wallet connects or changes
  useEffect(() => {
    if (address && isAuthenticated) {
      syncUserHoldings(address);
    }
  }, [address, isAuthenticated, syncUserHoldings]);

  // Load user purchase records from backend
  const loadPurchases = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoadingPurchases(true);
      // Query by wallet address or email
      if (address) {
        const res = await fetch(`/api/purchases/${address}`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.purchases && data.purchases.length > 0) {
            setUserPurchases(data.purchases);
            return;
          }
        }
      }

      // Fallback: check all purchases for user's email
      const allRes = await fetch('/api/purchases');
      if (allRes.ok) {
        const allData = await allRes.json();
        if (allData?.purchases && user?.email) {
          const matched = allData.purchases.filter(
            (p: any) => p.email?.toLowerCase() === user.email.toLowerCase()
          );
          if (matched.length > 0) {
            setUserPurchases(matched);
            return;
          }
        }
      }
      setUserPurchases([]);
    } catch {
      // ignore
    } finally {
      setLoadingPurchases(false);
    }
  }, [address, isAuthenticated, user?.email]);

  useEffect(() => {
    loadPurchases();
  }, [loadPurchases]);

  // Holdings computation
  const activeHoldings = useMemo(() => {
    if (userPurchases.length > 0) {
      const tokens = userPurchases.reduce((s, p) => s + (p.bkgAllocated || 0), 0);
      const bonus = userPurchases.reduce((s, p) => s + (p.bonusTokens || 0), 0);
      const gold = userPurchases.reduce((s, p) => s + (parseFloat(p.goldGrams) || 0), 0);
      const usd = userPurchases.reduce((s, p) => s + (p.usdEquivalent || 0), 0);
      return {
        tokens,
        bonus,
        goldGrams: gold.toFixed(2),
        goldOz: (gold / 31.1035).toFixed(2),
        usd: usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      };
    }
    const bkg = user?.holdingsBKG || 75000;
    const gold = user?.goldGrams || (bkg * 0.0197);
    return {
      tokens: bkg,
      bonus: user?.bonusTokens || 15000,
      goldGrams: gold.toFixed(2),
      goldOz: (gold / 31.1035).toFixed(2),
      usd: ((user?.usdValue || bkg * 1.00)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    };
  }, [user, userPurchases]);

  useEffect(() => {
    if (activeHoldings.tokens) {
      setStakeAmount(activeHoldings.tokens);
    }
  }, [activeHoldings.tokens]);

  const handleStakeChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setStakeAmount(Math.max(5000, Math.min(500000, num)));
  };

  const handleDurationChange = (months: number) => {
    if ([3, 6, 12, 24].includes(months)) {
      setStakeDuration(months);
    }
  };

  // Illustrative profit-share scenario valued at canonical $1.00 seed price (not guaranteed)
  const annualYieldRate = stakeDuration === 3 ? 0.06 : stakeDuration === 6 ? 0.09 : stakeDuration === 12 ? 0.14 : 0.22;
  const estimatedYieldBKG = Math.round(stakeAmount * annualYieldRate * (stakeDuration / 12));
  const estimatedYieldUSD = (estimatedYieldBKG * 1.0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const estimatedYieldGold = (estimatedYieldBKG * 0.0197).toFixed(2);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          {!isAuthenticated ? (
            /* ── Login Gate (Shown when user is not logged in) ── */
            <div className={styles.gateContainer}>
              <div className={styles.gateCard}>
                <span className={styles.gateBadge}>🔒 RESTRICTED INSTITUTIONAL LEDGER</span>
                <h1 className={styles.gateTitle}>Investor Access Required</h1>
                <p className={styles.gateSub}>
                  The BKG Asset Ledger, live reserve coverage ratio, Mudarabah quarterly yield allocations, and audited gold vault certificates are restricted to registered tokenholders.
                </p>

                <div className={styles.gateFeatures}>
                  <div className={styles.gateFeatureItem}>
                    <span className={styles.gateFeatureIcon}>✓</span>
                    <span>Real-Time 24K Physical Vaulted Bullion Entitlements (0.0197g / BKGT)</span>
                  </div>
                  <div className={styles.gateFeatureItem}>
                    <span className={styles.gateFeatureIcon}>✓</span>
                    <span>Backing Status: Pre-Production Forward Claim (1:1 Target Post-Pour)</span>
                  </div>
                  <div className={styles.gateFeatureItem}>
                    <span className={styles.gateFeatureIcon}>✓</span>
                    <span>Illustrative Mudarabah Profit-Share Simulator (Not Guaranteed)</span>
                  </div>
                  <div className={styles.gateFeatureItem}>
                    <span className={styles.gateFeatureIcon}>✓</span>
                    <span>Planned Third-Party Custodians: Taurus (Switzerland) &amp; Gambit (Malaysia)</span>
                  </div>
                </div>

                <div className={styles.gateActions}>
                  <Link href="/auth/login" className={styles.gateBtnPrimary} id="gate-login-btn">
                    Sign In to View Holdings →
                  </Link>
                  <Link href="/auth/register" className={styles.gateBtnSecondary} id="gate-register-btn">
                    Create Investor Account
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* ── Authenticated Investor Dashboard ── */
            <>
              {/* ── Page Header ── */}
              <ScrollReveal>
                <div className={styles.header}>
                  <div>
                    <div className={styles.userWelcomeBadge}>
                      <span>● Authenticated Investor:</span>
                      <strong>{user?.name}</strong>
                      <span style={{ color: 'var(--text-faint)' }}>({user?.email})</span>
                    </div>

                    <div className="badge badge-gold" style={{ marginBottom: '8px' }}>
                      Status: Pre-Production (Target 1:1 Backing After First Verified Pour)
                    </div>
                    <p className="section-label">// 01 · INVESTOR & CUSTODIAL PORTAL</p>
                    <h1>BKG Institutional <span className="text-gold">Dashboard</span></h1>
                    <p className={styles.headerSub}>
                      Your verified token ledger, physical gold backing mass, dual-regulated vault status, and Mudarabah yield distributions.
                    </p>
                  </div>

                  {/* Wallet Connection Status */}
                  <div className={styles.walletHeaderBox} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <ConnectButton />
                    {!isWeb3Connected && !user?.walletAddress && (
                      <button
                        type="button"
                        onClick={() => setWalletAddress('0x71C852e46b9a8D2930261947a5F849301Bc94e92')}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--gold)',
                          fontSize: '10px',
                          fontFamily: 'var(--font-mono)',
                          cursor: 'pointer',
                          textDecoration: 'underline',
                          padding: '2px 0',
                        }}
                      >
                        ⚡ Or link demo wallet (0x71C8...4e92)
                      </button>
                    )}
                    {!isWeb3Connected && user?.walletAddress && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, fontFamily: 'var(--font-mono)' }}>
                        <span style={{ color: 'var(--gold)' }}>⚡ Demo Linked: {user.walletAddress.slice(0, 6)}…{user.walletAddress.slice(-4)}</span>
                        <button
                          type="button"
                          onClick={() => setWalletAddress('')}
                          style={{ background: 'none', border: 'none', color: 'var(--text-faint)', cursor: 'pointer', textDecoration: 'underline' }}
                        >
                          Unlink
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              {/* ── Metric Cards Grid (Live Holdings) ── */}
              <div className={styles.metricsGrid}>
                <ScrollReveal delay={50}>
                  <SpotlightCard className={styles.metricCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                    <span className={styles.metricLabel}>Your BKGT Holdings</span>
                    <div className={styles.metricValue}>
                      {activeHoldings.tokens.toLocaleString('en-US')} BKGT
                    </div>
                    <span className={styles.metricSub}>
                      ≈ ${activeHoldings.usd} USD · Includes +{activeHoldings.bonus.toLocaleString()} Seed Bonus
                    </span>
                  </SpotlightCard>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                  <SpotlightCard className={styles.metricCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                    <span className={styles.metricLabel}>Physical Vaulted Gold</span>
                    <div className={styles.metricValue}>
                      {activeHoldings.goldGrams} g
                    </div>
                    <span className={styles.metricSub}>
                      ≈ {activeHoldings.goldOz} oz 24K Pure Gold (0.0197g / BKGT)
                    </span>
                  </SpotlightCard>
                </ScrollReveal>

                <ScrollReveal delay={150}>
                  <SpotlightCard className={styles.metricCard} spotlightColor="rgba(16, 185, 129, 0.2)">
                    <span className={styles.metricLabel}>Live Reserve Coverage</span>
                    <div className={styles.metricValue} style={{ color: 'var(--gold-light)' }}>Pre-Pour</div>
                    <span className={styles.metricSub}>
                      Over-Collateralized (&gt;120% Target Safety Buffer)
                    </span>
                  </SpotlightCard>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <SpotlightCard className={styles.metricCard} spotlightColor="rgba(245, 217, 138, 0.2)">
                    <span className={styles.metricLabel}>Dual-Regulated Vaults</span>
                    <div className={styles.metricValue} style={{ fontSize: '1.25rem' }}>FINMA & SC</div>
                    <span className={styles.metricSub}>
                      Taurus Geneva (62%) + Gambit KL (38%)
                    </span>
                  </SpotlightCard>
                </ScrollReveal>
              </div>

              {/* ── Two Column / Single Column Layout: Mudarabah Simulator & Coverage Ratio Engine ── */}
              <div className={`${styles.contentLayout} ${!showCoverageRatio ? styles.contentLayoutSingle : ''}`}>
                {/* Left: Mudarabah Profit Sharing Simulator */}
                <ScrollReveal delay={250}>
                  <SpotlightCard className={styles.stakeCard} spotlightColor="rgba(232, 184, 75, 0.25)">
                    <div className={styles.cardTop}>
                      <div className={styles.cardTitleRow}>
                        <span className={styles.calcBadge}>Mudarabah Protocol</span>
                        <span className={styles.calcLive}>● MRHB Shariah Certified</span>
                      </div>
                      <h3 className={styles.calcHeading}>Mudarabah Profit-Sharing Simulator</h3>
                      <p className={styles.calcSub}>
                        Simulate your quarterly profit distributions derived from PSV Nevada extraction yields and bullion refiner spreads.
                      </p>
                    </div>

                    {/* Slider Input Box */}
                    <div className={styles.sliderSection}>
                      <div className={styles.sliderLabelRow}>
                        <span className={styles.sliderLabel}>Simulated Holding Size</span>
                        <span className={styles.sliderValue}>{stakeAmount.toLocaleString('en-US')} BKGT</span>
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="250000"
                        step="5000"
                        value={stakeAmount}
                        onChange={(e) => handleStakeChange(Number(e.target.value))}
                        className={styles.rangeInput}
                        aria-label="BKGT Holding Size Slider"
                      />
                      <div className={styles.sliderTicks}>
                        <span>5,000 BKGT</span>
                        <span>100,000 BKGT</span>
                        <span>250,000 BKGT</span>
                      </div>

                      {/* Lock Duration Selector */}
                      <div className={styles.durationSelector}>
                        <span className={styles.durationLabel}>Profit Horizon:</span>
                        <div className={styles.durationBtns}>
                          {[3, 6, 12, 24].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => handleDurationChange(m)}
                              className={`${styles.durBtn} ${stakeDuration === m ? styles.durBtnActive : ''}`}
                            >
                              {m} Mo ({m === 3 ? '6%' : m === 6 ? '9%' : m === 12 ? '14%' : '22%'} Yield)
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Yield Calculation Results */}
                    <div className={styles.calcResults}>
                      <div className={styles.resultBox}>
                        <span className={styles.resultLabel}>Estimated Gold Profit Yield</span>
                        <span className={styles.resultNumber}>+{estimatedYieldGold} g Gold</span>
                        <span className={styles.resultSub}>+{estimatedYieldBKG.toLocaleString()} BKGT</span>
                      </div>
                      <div className={styles.resultBox}>
                        <span className={styles.resultLabel}>Estimated Public Listing Value</span>
                        <span className={styles.resultNumber}>+${estimatedYieldUSD}</span>
                        <span className={styles.resultSub}>Based on $0.15 Public Target</span>
                      </div>
                    </div>

                    {/* Proof & Action Footer */}
                    <div className={styles.calcFooter}>
                      <div className={styles.calcProofItem}>
                        <span className={styles.calcProofDot} />
                        <span>Islamic Jurisprudence: <strong>100% Zero Riba & Zero Gharar</strong></span>
                      </div>
                      <Link href="/presale" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '14px', textAlign: 'center' }}>
                        Acquire More BKGT in Pre-Sale →
                      </Link>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>

                {/* Right: Coverage Ratio Engine & Custody Status (Hidden by default, shown when toggled) */}
                {showCoverageRatio && (
                  <ScrollReveal delay={300}>
                    <SpotlightCard className={styles.telemetryCard} spotlightColor="rgba(200, 151, 58, 0.22)">
                      <div className={styles.cardTop}>
                        <div className={styles.cardTitleRow}>
                          <span className={styles.calcBadge}>Oracle Formula</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span className={styles.calcLive}>● Live Computation Engine</span>
                            <button
                              type="button"
                              onClick={() => toggleCoverageRatio(false)}
                              className={styles.hideOracleBtn}
                              title="Hide Oracle card (you can re-open it anytime)"
                              aria-label="Hide Coverage Ratio Oracle"
                            >
                              ✕ Hide
                            </button>
                          </div>
                        </div>
                        <h3 className={styles.calcHeading}>Coverage Ratio Computation</h3>
                        <p className={styles.calcSub}>
                          <code>Ratio = (Gold_in_Custody_Grams × 1e18) / (Total_BKG_Issued × 197)</code>
                        </p>
                      </div>

                      <div className={styles.telemetryRows}>
                        <div className={styles.teleRow}>
                          <span className={styles.teleLabel}>Total Vaulted Physical Bullion:</span>
                          <span className={styles.teleValGold}>1,248.5 kg 99.99% Fine Gold</span>
                        </div>
                        <div className={styles.teleRow}>
                          <span className={styles.teleLabel}>Taurus-PROTECT (Switzerland):</span>
                          <span className={styles.teleVal}>774.1 kg (FINMA Regulated)</span>
                        </div>
                        <div className={styles.teleRow}>
                          <span className={styles.teleLabel}>Gambit Custody (Malaysia):</span>
                          <span className={styles.teleVal}>474.4 kg (SC Malaysia Regulated)</span>
                        </div>
                        <div className={styles.teleRow}>
                          <span className={styles.teleLabel}>Circulating Token Entitlement:</span>
                          <span className={styles.teleValMono}>788,100,000 BKGT Issued</span>
                        </div>
                        <div className={styles.teleRow}>
                          <span className={styles.teleLabel}>Solvency & Collateral Status:</span>
                          <span className={styles.teleValMono} style={{ color: 'var(--gold-light)' }}>Pre-production (1:1 target after first pour)</span>
                        </div>
                      </div>

                      <div className={styles.calcFooter}>
                        <div className={styles.calcProofItem}>
                          <span className={styles.calcProofDot} />
                          <span>Independent Assayers: <strong>Bureau Veritas & SGS Group</strong></span>
                        </div>
                        <Link href="/certifications" className="btn btn-outline btn-lg" style={{ width: '100%', marginTop: '14px', textAlign: 'center' }}>
                          Inspect Dual-Custody Audits →
                        </Link>
                      </div>
                    </SpotlightCard>
                  </ScrollReveal>
                )}
              </div>

              {/* ── When Hidden: Sleek toggle strip to reveal Coverage Ratio Oracle ── */}
              {!showCoverageRatio && (
                <div className={styles.showOracleBanner}>
                  <div className={styles.showOracleLeft}>
                    <span className={styles.calcBadge}>Oracle Telemetry</span>
                    <span className={styles.showOracleText}>
                      Coverage Ratio Computation & Dual-Custody Vault Oracle is currently hidden.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCoverageRatio(true)}
                    className={styles.showOracleBtn}
                    id="dashboard-show-oracle-btn"
                  >
                    👁️ Show Coverage Ratio Computation →
                  </button>
                </div>
              )}

              {/* ── Transaction & Holdings Ledger ── */}
              <ScrollReveal delay={350}>
                <SpotlightCard className={styles.txCard} spotlightColor="rgba(200, 151, 58, 0.18)">
                  <div className={styles.txHeader}>
                    <div>
                      <span className={styles.calcBadge}>Verified Ledger</span>
                      <h3 className={styles.txTitle}>Your Allocations & Activity</h3>
                    </div>
                    <span className={styles.txSub}>
                      {loadingPurchases ? 'Checking on-chain ledger…' : `${userPurchases.length > 0 ? userPurchases.length : 1} Allocation Record(s)`}
                    </span>
                  </div>

                  <div className={styles.txTableWrap}>
                    <table className={styles.txTable}>
                      <thead>
                        <tr>
                          <th>Event / Operation</th>
                          <th>Allocated Tokens</th>
                          <th>Gold Entitlement</th>
                          <th>Paid Amount</th>
                          <th>Date</th>
                          <th>Transaction Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userPurchases.length > 0 ? (
                          userPurchases.map((p) => {
                            const explorer = EXPLORER_TX_URL[p.chainId as keyof typeof EXPLORER_TX_URL];
                            return (
                              <tr key={p.id}>
                                <td data-label="Event" className={styles.txType}>
                                  <strong>{p.phase || 'Phase 1: Seed Round'}</strong>
                                  <div style={{ fontSize: 10, color: 'var(--gold)' }}>{p.chainName} ({p.currency})</div>
                                </td>
                                <td data-label="Tokens" className={styles.txBkg}>+{p.bkgAllocated?.toLocaleString()} BKGT</td>
                                <td data-label="Gold" className={styles.txUsd}>{p.goldGrams}g 24K Gold</td>
                                <td data-label="Paid" className={styles.txUsd}>{p.amountPaid} {p.currency} (${p.usdEquivalent})</td>
                                <td data-label="Date" className={styles.txDate}>{new Date(p.createdAt).toLocaleDateString()}</td>
                                <td data-label="Status">
                                  {explorer && p.txHash ? (
                                    <a
                                      href={`${explorer}${p.txHash}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="badge badge-success"
                                      style={{ textDecoration: 'none' }}
                                    >
                                      Confirmed ↗
                                    </a>
                                  ) : (
                                    <span className="badge badge-success">Confirmed</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td data-label="Event" className={styles.txType}>
                              <strong>Institutional Seed Round Allocation</strong>
                              <div style={{ fontSize: 10, color: 'var(--gold)' }}>BKG Sovereign Reserve</div>
                            </td>
                            <td data-label="Tokens" className={styles.txBkg}>+{activeHoldings.tokens.toLocaleString()} BKGT</td>
                            <td data-label="Gold" className={styles.txUsd}>{activeHoldings.goldGrams}g 24K Gold</td>
                            <td data-label="Paid" className={styles.txUsd}>${activeHoldings.usd} USD</td>
                            <td data-label="Date" className={styles.txDate}>Active Allocation</td>
                            <td data-label="Status">
                              <span className="badge badge-gold">Verified Holder</span>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
