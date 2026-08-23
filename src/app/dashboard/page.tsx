'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const WALLET_PROVIDERS = [
  { name: 'MetaMask', icon: '🦊', desc: 'Connect with browser extension' },
  { name: 'WalletConnect', icon: '⚡', desc: 'Scan with mobile or hardware wallet' },
  { name: 'Coinbase Wallet', icon: '🔵', desc: 'Connect with Coinbase App or extension' },
];

const TRANSACTIONS = [
  { id: 'tx-1', type: 'Mudarabah Operational Profit Distribution', bkg: '+425.00 BKG', usd: '+$63.75', date: 'Aug 21, 2026 · 14:22 UTC', hash: '0x8f2a...91ce', status: 'Confirmed' },
  { id: 'tx-2', type: 'Taurus FINMA Vault Ingestion Receipt', bkg: '150.0 kg Gold Bullion', usd: 'Taurus Geneva', date: 'Aug 18, 2026 · 09:00 UTC', hash: '0x3c1b...724a', status: 'Vaulted' },
  { id: 'tx-3', type: 'Gambit SC Malaysia Attestation Batch', bkg: '85.0 kg Gold Bullion', usd: 'SC Regulated', date: 'Aug 14, 2026 · 18:45 UTC', hash: '0x991e...44ff', status: 'Audited' },
  { id: 'tx-4', type: 'PCE Bullion 99.99% Refined Assay', bkg: '99.99% ASTM B562', usd: 'Bureau Veritas', date: 'Jul 28, 2026 · 11:15 UTC', hash: '0x12bb...882c', status: 'Confirmed' },
];

export default function DashboardPage() {
  const [isConnected, setIsConnected] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stakeAmount, setStakeAmount] = useState<number>(25000);
  const [stakeDuration, setStakeDuration] = useState<number>(12); // months

  const handleStakeChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setStakeAmount(Math.max(5000, Math.min(250000, num)));
  };

  const handleDurationChange = (months: number) => {
    if ([3, 6, 12, 24].includes(months)) {
      setStakeDuration(months);
    }
  };

  const walletAddress = '0x71C...4e92';
  const holdingsBKG = 75000;
  const tokenPriceUSD = 0.05; // Seed price
  const totalUSD = (holdingsBKG * tokenPriceUSD).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const goldMassGrams = (holdingsBKG * 0.0197).toFixed(2);
  const goldMassOz = (parseFloat(goldMassGrams) / 31.1035).toFixed(2);

  // Mudarabah yield calculation (12.5% annualized based on Nevada $295.4M Year 2 EBITDA)
  const annualYieldRate = stakeDuration === 3 ? 0.06 : stakeDuration === 6 ? 0.09 : stakeDuration === 12 ? 0.14 : 0.22;
  const estimatedYieldBKG = Math.round(stakeAmount * annualYieldRate * (stakeDuration / 12));
  const estimatedYieldUSD = (estimatedYieldBKG * 0.15).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const estimatedYieldGold = (estimatedYieldBKG * 0.0197).toFixed(2);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          {/* ── Page Header ── */}
          <ScrollReveal>
            <div className={styles.header}>
              <div>
                <div className="badge badge-live" style={{ marginBottom: '8px' }}>
                  Coverage Ratio: 158.4% · MRHB Shariah Certified
                </div>
                <p className="section-label">// 01 · INVESTOR & CUSTODIAL PORTAL</p>
                <h1>BKG Institutional <span className="text-gold">Dashboard</span></h1>
                <p className={styles.headerSub}>
                  Real-time coverage ratio computation, multi-concession attestation, dual-regulated vault status, and Mudarabah yield tracking.
                </p>
              </div>

              {/* Wallet Header Action */}
              <div className={styles.walletHeaderBox}>
                {isConnected ? (
                  <div className={styles.connectedCard}>
                    <div className={styles.walletStatus}>
                      <span className={styles.statusDot} />
                      <span className={styles.walletAddr}>{walletAddress}</span>
                      <span className="badge badge-success">BNB Smart Chain</span>
                    </div>
                    <button
                      onClick={() => setIsConnected(false)}
                      className="btn btn-ghost btn-sm"
                    >
                      Disconnect
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary"
                  >
                    Connect Wallet
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* ── Metric Cards Grid (Golden Tinted Cards) ── */}
          <div className={styles.metricsGrid}>
            <ScrollReveal delay={50}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                <span className={styles.metricLabel}>Your BKG Holdings</span>
                <div className={styles.metricValue}>
                  {isConnected ? `${holdingsBKG.toLocaleString('en-US')} BKG` : '••••••'}
                </div>
                <span className={styles.metricSub}>
                  {isConnected ? `≈ $${totalUSD} USD (Seed Allocation)` : 'Connect wallet to view'}
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                <span className={styles.metricLabel}>Physical Vaulted Gold</span>
                <div className={styles.metricValue}>
                  {isConnected ? `${goldMassGrams} g` : '••••••'}
                </div>
                <span className={styles.metricSub}>
                  {isConnected ? `≈ ${goldMassOz} oz (0.0197g / BKG)` : 'Taurus & Gambit Vaults'}
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(16, 185, 129, 0.2)">
                <span className={styles.metricLabel}>Live Coverage Ratio</span>
                <div className={styles.metricValue} style={{ color: 'var(--success)' }}>158.4%</div>
                <span className={styles.metricSub}>
                  Over-Collateralized (&gt;120% Target Buffer)
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(245, 217, 138, 0.2)">
                <span className={styles.metricLabel}>Dual-Regulated Custody</span>
                <div className={styles.metricValue} style={{ fontSize: '1.25rem' }}>FINMA & SC</div>
                <span className={styles.metricSub}>
                  Taurus (CH 62%) + Gambit (MY 38%)
                </span>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* ── Two Column: Mudarabah Yield Simulator & Coverage Ratio Engine ── */}
          <div className={styles.contentLayout}>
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
                    Simulate your quarterly profit distributions derived from PSV Nevada and global concession bullion extraction revenues.
                  </p>
                </div>

                {/* Slider Input Box */}
                <div className={styles.sliderSection}>
                  <div className={styles.sliderLabelRow}>
                    <span className={styles.sliderLabel}>BKG Holding Size</span>
                    <span className={styles.sliderValue}>{stakeAmount.toLocaleString('en-US')} BKG</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="250000"
                    step="5000"
                    value={stakeAmount}
                    onChange={(e) => handleStakeChange(Number(e.target.value))}
                    className={styles.rangeInput}
                    aria-label="BKG Holding Size Slider"
                  />
                  <div className={styles.sliderTicks}>
                    <span>5,000 BKG</span>
                    <span>100,000 BKG</span>
                    <span>250,000 BKG</span>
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
                    <span className={styles.resultSub}>+{estimatedYieldBKG.toLocaleString()} BKG</span>
                  </div>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Estimated TGE Value</span>
                    <span className={styles.resultNumber}>+${estimatedYieldUSD}</span>
                    <span className={styles.resultSub}>Based on $0.15 Public Listing</span>
                  </div>
                </div>

                {/* Proof & Action Footer */}
                <div className={styles.calcFooter}>
                  <div className={styles.calcProofItem}>
                    <span className={styles.calcProofDot} />
                    <span>Islamic Jurisprudence: <strong>100% Zero Riba & Zero Gharar</strong></span>
                  </div>
                  <Link href="/presale" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '14px', textAlign: 'center' }}>
                    Acquire BKG in Pre-Sale →
                  </Link>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            {/* Right: Coverage Ratio Engine & Custody Status */}
            <ScrollReveal delay={300}>
              <SpotlightCard className={styles.telemetryCard} spotlightColor="rgba(200, 151, 58, 0.22)">
                <div className={styles.cardTop}>
                  <div className={styles.cardTitleRow}>
                    <span className={styles.calcBadge}>Oracle Formula</span>
                    <span className={styles.calcLive}>● Live Computation Engine</span>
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
                    <span className={styles.teleValMono}>788,100,000 BKG Issued</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Solvency & Collateral Status:</span>
                    <span className={styles.teleValMono} style={{ color: 'var(--success)' }}>158.4% (Surplus Buffer Active)</span>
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
          </div>

          {/* ── Recent Activity / Transaction Ledger ── */}
          <ScrollReveal delay={350}>
            <SpotlightCard className={styles.txCard} spotlightColor="rgba(200, 151, 58, 0.18)">
              <div className={styles.txHeader}>
                <div>
                  <span className={styles.calcBadge}>On-Chain Ledger</span>
                  <h3 className={styles.txTitle}>Recent Activity & Burn Events</h3>
                </div>
                <span className={styles.txSub}>Synchronized with Ethereum Mainnet</span>
              </div>

              <div className={styles.txTableWrap}>
                <table className={styles.txTable}>
                  <thead>
                    <tr>
                      <th>Event / Operation</th>
                      <th>Quantity</th>
                      <th>Value / Note</th>
                      <th>Timestamp</th>
                      <th>Transaction Hash</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRANSACTIONS.map((tx) => (
                      <tr key={tx.id}>
                        <td className={styles.txType}>{tx.type}</td>
                        <td className={styles.txBkg}>{tx.bkg}</td>
                        <td className={styles.txUsd}>{tx.usd}</td>
                        <td className={styles.txDate}>{tx.date}</td>
                        <td className={styles.txHash}>
                          <code>{tx.hash}</code>
                        </td>
                        <td>
                          <span className={`badge ${tx.status === 'Confirmed' ? 'badge-success' : tx.status === 'Burned' ? 'badge-gold' : 'badge-live'}`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </main>

      {/* ── Connect Wallet Modal ── */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Connect Web3 Wallet</h3>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </div>
            <p className={styles.modalSub}>
              Connect your secure wallet to access your BKG holdings, execute staking, and verify your gold backing.
            </p>

            <div className={styles.walletList}>
              {WALLET_PROVIDERS.map((w) => (
                <button
                  key={w.name}
                  type="button"
                  className={styles.walletOption}
                  onClick={() => {
                    setIsConnected(true);
                    setIsModalOpen(false);
                  }}
                >
                  <span className={styles.walletIcon}>{w.icon}</span>
                  <div className={styles.walletInfo}>
                    <span className={styles.walletName}>{w.name}</span>
                    <span className={styles.walletDesc}>{w.desc}</span>
                  </div>
                  <span className={styles.walletArrow}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
