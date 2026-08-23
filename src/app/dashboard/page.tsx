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
  { id: 'tx-1', type: 'On-Chain NSR Royalty Settlement', bkg: '+142.50 BKG', usd: '+$405.70', date: 'Aug 17, 2026 · 14:22 UTC', hash: '0x8f2a...91ce', status: 'Confirmed' },
  { id: 'tx-2', type: 'Sulbet 77 MPa Batch Verification', bkg: '77 MPa Concrete', usd: 'WAT Certified', date: 'Aug 15, 2026 · 09:00 UTC', hash: '0x3c1b...724a', status: 'Oracle Verified' },
  { id: 'tx-3', type: 'Quarterly NSR Buyback & Burn', bkg: '-450,000 BKG', usd: '$1.28M Deflationary', date: 'Aug 01, 2026 · 18:45 UTC', hash: '0x991e...44ff', status: 'Burned' },
  { id: 'tx-4', type: 'PCE Bullion Yield Recorded', bkg: '99.99% Purity', usd: 'ASTM B562 Grade 1', date: 'Jul 28, 2026 · 11:15 UTC', hash: '0x12bb...882c', status: 'Confirmed' },
];

export default function DashboardPage() {
  const [isConnected, setIsConnected] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stakeAmount, setStakeAmount] = useState<number>(5000);
  const [stakeDuration, setStakeDuration] = useState<number>(12); // months

  const handleStakeChange = (val: number) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    setStakeAmount(Math.max(1000, Math.min(50000, num)));
  };

  const handleDurationChange = (months: number) => {
    if ([3, 6, 12].includes(months)) {
      setStakeDuration(months);
    }
  };

  const walletAddress = '0x71C...4e92';
  const holdingsBKG = 15420;
  const tokenPriceUSD = 2.847;
  const totalUSD = (holdingsBKG * tokenPriceUSD).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const goldMassGrams = (holdingsBKG * 0.0436).toFixed(2);
  const goldMassOz = (parseFloat(goldMassGrams) / 31.1035).toFixed(2);

  // Staking yield calculation
  const aprPct = stakeDuration === 3 ? 4.5 : stakeDuration === 6 ? 6.2 : 8.4;
  const estimatedYieldBKG = ((stakeAmount * (aprPct / 100) * (stakeDuration / 12))).toFixed(2);
  const estimatedYieldUSD = (parseFloat(estimatedYieldBKG) * tokenPriceUSD).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          {/* ── Page Header ── */}
          <ScrollReveal>
            <div className={styles.header}>
              <div>
                <p className="section-label">// 01 · INVESTOR PORTAL</p>
                <h1>Institutional <span className="text-gold">Dashboard</span></h1>
                <p className={styles.headerSub}>
                  Real-time gold reserve verification, holding metrics, staking yields, and on-chain telemetry.
                </p>
              </div>

              {/* Wallet Header Action */}
              <div className={styles.walletHeaderBox}>
                {isConnected ? (
                  <div className={styles.connectedCard}>
                    <div className={styles.walletStatus}>
                      <span className={styles.statusDot} />
                      <span className={styles.walletAddr}>{walletAddress}</span>
                      <span className="badge badge-success">Ethereum</span>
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
                <span className={styles.metricLabel}>Your BKG Balance</span>
                <div className={styles.metricValue}>
                  {isConnected ? `${holdingsBKG.toLocaleString('en-US')} BKG` : '••••••'}
                </div>
                <span className={styles.metricSub}>
                  {isConnected ? `≈ $${totalUSD} USD` : 'Connect wallet to view'}
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                <span className={styles.metricLabel}>Vaulted Physical Gold</span>
                <div className={styles.metricValue}>
                  {isConnected ? `${goldMassGrams} g` : '••••••'}
                </div>
                <span className={styles.metricSub}>
                  {isConnected ? `≈ ${goldMassOz} Troy Ounces Claim` : 'Allocated in regulated vaults'}
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(16, 185, 129, 0.2)">
                <span className={styles.metricLabel}>Nevada Platform Scaling</span>
                <div className={styles.metricValue}>2,600 TPD</div>
                <span className={styles.metricSub}>
                  Vander & Lincoln 1 Mines (Model v3.0d)
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(245, 217, 138, 0.2)">
                <span className={styles.metricLabel}>Gold Spot Price (XAU)</span>
                <div className={styles.metricValue}>$4,400.00</div>
                <span className={styles.metricSub}>
                  August 2026 Spot · Kitco/Umicore Feed
                </span>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* ── Two Column: Staking Simulator & Proof of Reserves ── */}
          <div className={styles.contentLayout}>
            {/* Left: Staking Simulator */}
            <ScrollReveal delay={250}>
              <SpotlightCard className={styles.stakeCard} spotlightColor="rgba(232, 184, 75, 0.25)">
                <div className={styles.cardTop}>
                  <div className={styles.cardTitleRow}>
                    <span className={styles.calcBadge}>Yield Protocol</span>
                    <span className={styles.calcLive}>● Live Peg</span>
                  </div>
                  <h3 className={styles.calcHeading}>Gold Backed Staking Simulator</h3>
                  <p className={styles.calcSub}>
                    Simulate your staking returns backed by real physical gold revenues and quarterly deflationary burns.
                  </p>
                </div>

                {/* Slider Input Box */}
                <div className={styles.sliderSection}>
                  <div className={styles.sliderLabelRow}>
                    <span className={styles.sliderLabel}>Stake Amount</span>
                    <span className={styles.sliderValue}>{stakeAmount.toLocaleString('en-US')} BKG</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="500"
                    value={stakeAmount}
                    onChange={(e) => handleStakeChange(Number(e.target.value))}
                    className={styles.rangeInput}
                    aria-label="BKG Staking Amount Slider"
                  />
                  <div className={styles.sliderTicks}>
                    <span>1,000 BKG</span>
                    <span>25,000 BKG</span>
                    <span>50,000 BKG</span>
                  </div>

                  {/* Lock Duration Selector */}
                  <div className={styles.durationSelector}>
                    <span className={styles.durationLabel}>Lock Duration:</span>
                    <div className={styles.durationBtns}>
                      {[3, 6, 12].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => handleDurationChange(m)}
                          className={`${styles.durBtn} ${stakeDuration === m ? styles.durBtnActive : ''}`}
                        >
                          {m} Months ({m === 3 ? '4.5%' : m === 6 ? '6.2%' : '8.4%'} APR)
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Yield Calculation Results */}
                <div className={styles.calcResults}>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Estimated Token Yield</span>
                    <span className={styles.resultNumber}>+{estimatedYieldBKG} BKG</span>
                    <span className={styles.resultSub}>Based on {aprPct}% Annualized APR</span>
                  </div>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Estimated Asset Value</span>
                    <span className={styles.resultNumber}>+${estimatedYieldUSD}</span>
                    <span className={styles.resultSub}>Based on $2.847 / BKG</span>
                  </div>
                </div>

                {/* Proof & Action Footer */}
                <div className={styles.calcFooter}>
                  <div className={styles.calcProofItem}>
                    <span className={styles.calcProofDot} />
                    <span>Compounding Yield: <strong>On-Chain NSR Buyback & Burn</strong></span>
                  </div>
                  <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '14px' }}>
                    Stake BKG for Gold Yield →
                  </button>
                </div>
              </SpotlightCard>
            </ScrollReveal>

            {/* Right: Proof of Reserves Live Telemetry */}
            <ScrollReveal delay={300}>
              <SpotlightCard className={styles.telemetryCard} spotlightColor="rgba(200, 151, 58, 0.22)">
                <div className={styles.cardTop}>
                  <div className={styles.cardTitleRow}>
                    <span className={styles.calcBadge}>On-Chain Proof</span>
                    <span className={styles.calcLive}>● Live Telemetry</span>
                  </div>
                  <h3 className={styles.calcHeading}>3Zero Operational Telemetry</h3>
                  <p className={styles.calcSub}>
                    Direct cryptographic verification of 3Zero closed-loop mining telemetry and PSV Nevada operations.
                  </p>
                </div>

                <div className={styles.telemetryRows}>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Active Nevada Concessions:</span>
                    <span className={styles.teleVal}>Vander Mine & Lincoln 1 Mine</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Pre-Concentration (EDMSU):</span>
                    <span className={styles.teleValGold}>50 t/h · 15 kW · 0L Water</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Refinery Efficiency (PCE):</span>
                    <span className={styles.teleVal}>&gt;98% Current Efficiency · 0 Cyanide</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Tailings Conversion (Sulbet):</span>
                    <span className={styles.teleValMono}>100% Converted · 77 MPa Concrete</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Digital Twin / NSR Engine:</span>
                    <span className={styles.teleValMono}>WO2015/142160 Osman Patent</span>
                  </div>
                </div>

                <div className={styles.calcFooter}>
                  <div className={styles.calcProofItem}>
                    <span className={styles.calcProofDot} />
                    <span>Industrial Validation: <strong>KGHM Polska Miedź & ENAMI Chile</strong></span>
                  </div>
                  <Link href="/certifications" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '14px' }}>
                    View Official Audit Certificates →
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
