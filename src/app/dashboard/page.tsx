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
  { id: 'tx-1', type: 'Reward Distributed', bkgt: '+142.50 BKGT', usd: '+$405.70', date: 'Aug 17, 2025 · 14:22 UTC', hash: '0x8f2a...91ce', status: 'Confirmed' },
  { id: 'tx-2', type: 'Quarterly Gold Audit Verification', bkgt: '12,800 kg', usd: '100% Backed', date: 'Aug 15, 2025 · 09:00 UTC', hash: '0x3c1b...724a', status: 'Oracle Verified' },
  { id: 'tx-3', type: 'Buyback & Burn Event #4', bkgt: '-450,000 BKGT', usd: '$1.28M Deflationary', date: 'Aug 01, 2025 · 18:45 UTC', hash: '0x991e...44ff', status: 'Burned' },
  { id: 'tx-4', type: 'Token Purchase (Uniswap v3)', bkgt: '+5,000.00 BKGT', usd: '$14,235.00', date: 'Jul 28, 2025 · 11:15 UTC', hash: '0x12bb...882c', status: 'Confirmed' },
];

export default function DashboardPage() {
  const [isConnected, setIsConnected] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stakeAmount, setStakeAmount] = useState<number>(5000);
  const [stakeDuration, setStakeDuration] = useState<number>(12); // months

  const walletAddress = '0x71C...4e92';
  const holdingsBKGT = 15420;
  const tokenPriceUSD = 2.847;
  const totalUSD = (holdingsBKGT * tokenPriceUSD).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const goldMassGrams = (holdingsBKGT * 0.0436).toFixed(2);
  const goldMassOz = (parseFloat(goldMassGrams) / 31.1035).toFixed(2);

  // Staking yield calculation
  const aprPct = stakeDuration === 3 ? 4.5 : stakeDuration === 6 ? 6.2 : 8.4;
  const estimatedYieldBKGT = ((stakeAmount * (aprPct / 100) * (stakeDuration / 12))).toFixed(2);
  const estimatedYieldUSD = (parseFloat(estimatedYieldBKGT) * tokenPriceUSD).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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
                <span className={styles.metricLabel}>Your BKGT Balance</span>
                <div className={styles.metricValue}>
                  {isConnected ? `${holdingsBKGT.toLocaleString('en-US')} BKGT` : '••••••'}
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
                <span className={styles.metricLabel}>Global Reserve Backing</span>
                <div className={styles.metricValue}>100.00%</div>
                <span className={styles.metricSub}>
                  12,800 kg Total Reserves Verified
                </span>
              </SpotlightCard>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <SpotlightCard className={styles.metricCard} spotlightColor="rgba(245, 217, 138, 0.2)">
                <span className={styles.metricLabel}>Live Gold Peg (XAU)</span>
                <div className={styles.metricValue}>$2,031.40</div>
                <span className={styles.metricSub}>
                  Chainlink Oracle · Sub-second update
                </span>
              </SpotlightCard>
            </ScrollReveal>
          </div>

          {/* ── Two Column: Staking Simulator & Proof of Reserves (Matching Interactive Simulator Card) ── */}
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
                    <span className={styles.sliderValue}>{stakeAmount.toLocaleString('en-US')} BKGT</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="500"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(Number(e.target.value))}
                    className={styles.rangeInput}
                    aria-label="BKGT Staking Amount Slider"
                  />
                  <div className={styles.sliderTicks}>
                    <span>1,000 BKGT</span>
                    <span>25,000 BKGT</span>
                    <span>50,000 BKGT</span>
                  </div>

                  {/* Lock Duration Selector */}
                  <div className={styles.durationSelector}>
                    <span className={styles.durationLabel}>Lock Duration:</span>
                    <div className={styles.durationBtns}>
                      {[3, 6, 12].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setStakeDuration(m)}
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
                    <span className={styles.resultNumber}>+{estimatedYieldBKGT} BKGT</span>
                    <span className={styles.resultSub}>Based on {aprPct}% Annualized APR</span>
                  </div>
                  <div className={styles.resultBox}>
                    <span className={styles.resultLabel}>Estimated Asset Value</span>
                    <span className={styles.resultNumber}>+${estimatedYieldUSD}</span>
                    <span className={styles.resultSub}>Based on $2.847 / BKGT</span>
                  </div>
                </div>

                {/* Proof & Action Footer */}
                <div className={styles.calcFooter}>
                  <div className={styles.calcProofItem}>
                    <span className={styles.calcProofDot} />
                    <span>Compounding Yield: <strong>Quarterly Automated Buyback & Burn</strong></span>
                  </div>
                  <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '14px' }}>
                    Stake BKGT for Gold Yield →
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
                  <h3 className={styles.calcHeading}>Reserve Telemetry & Vault Hash</h3>
                  <p className={styles.calcSub}>
                    Direct cryptographic verification of physical gold bullion stored in regulated global vaults.
                  </p>
                </div>

                <div className={styles.telemetryRows}>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Active Mines in Pool:</span>
                    <span className={styles.teleVal}>3 (Ghana, Kazakhstan, Peru)</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Total Vaulted Bullion:</span>
                    <span className={styles.teleValGold}>12,800.00 kg</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Last Audit Certificate:</span>
                    <span className={styles.teleVal}>Bureau Veritas · Q2 2025</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Oracle Feed:</span>
                    <span className={styles.teleValMono}>Chainlink XAU/USD / ETH</span>
                  </div>
                  <div className={styles.teleRow}>
                    <span className={styles.teleLabel}>Smart Contract Hash:</span>
                    <span className={styles.teleValMono}>0x3F8a...9B1E</span>
                  </div>
                </div>

                <div className={styles.calcFooter}>
                  <div className={styles.calcProofItem}>
                    <span className={styles.calcProofDot} />
                    <span>Independent Assays: <strong>Bureau Veritas & SGS Group</strong></span>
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
                        <td className={styles.txBkgt}>{tx.bkgt}</td>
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
              Connect your secure wallet to access your BKGT holdings, execute staking, and verify your gold backing.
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
