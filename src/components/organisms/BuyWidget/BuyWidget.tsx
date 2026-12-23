"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useChainId } from "wagmi";
import { useBuyBKG, calcBKG, type PayCurrency, type PayChainId } from "@/lib/hooks/useBuyBKG";
import { useTokenRates } from "@/lib/hooks/useTokenRates";
import { useGoldPrice } from "@/lib/hooks/useGoldPrice";
import { EXPLORER_TX_URL, CHAIN_NAMES } from "@/lib/web3/chains";
import { useAuthStore } from "@/lib/store/authStore";
import KycModal from "../KycModal/KycModal";
import { TokenLogo } from "./CryptoIcons";
import styles from "./BuyWidget.module.css";

// ── Currency / Chain matrix ───────────────────────────────────
interface CurrencyOption {
  id: PayCurrency;
  label: string;
  chainId: PayChainId;
  chainLabel: string;
  isNative: boolean;
}

const CURRENCY_OPTIONS: CurrencyOption[] = [
  { id: "ETH",  label: "ETH",  chainId: 1,     chainLabel: "Ethereum",  isNative: true },
  { id: "USDT", label: "USDT", chainId: 1,     chainLabel: "Ethereum",  isNative: false },
  { id: "USDC", label: "USDC", chainId: 1,     chainLabel: "Ethereum",  isNative: false },
  { id: "BNB",  label: "BNB",  chainId: 56,    chainLabel: "BNB Chain", isNative: true },
  { id: "USDT", label: "USDT", chainId: 56,    chainLabel: "BNB Chain", isNative: false },
  { id: "USDC", label: "USDC", chainId: 56,    chainLabel: "BNB Chain", isNative: false },
  { id: "AVAX", label: "AVAX", chainId: 43114, chainLabel: "Avalanche", isNative: true },
  { id: "USDT", label: "USDT", chainId: 43114, chainLabel: "Avalanche", isNative: false },
  { id: "USDC", label: "USDC", chainId: 43114, chainLabel: "Avalanche", isNative: false },
];

const CHAIN_GROUPS: { chainId: PayChainId; label: string }[] = [
  { chainId: 1,     label: "Ethereum" },
  { chainId: 56,    label: "BNB Chain" },
  { chainId: 43114, label: "Avalanche" },
];

const STEP_LABELS: Record<string, string> = {
  idle: "",
  connecting: "Connecting wallet…",
  switching_chain: "Switching network…",
  approving: "Approving token spend…",
  waiting_approve: "Waiting for approval…",
  sending: "Sending transaction…",
  waiting_tx: "Awaiting confirmation…",
  recording: "Recording purchase…",
  success: "Purchase complete!",
  error: "Transaction failed",
};

export default function BuyWidget() {
  const liveRates = useTokenRates();
  const goldPriceInfo = useGoldPrice();
  const chainId = useChainId();

  const [activeTab, setActiveTab] = useState<"buy" | "history">("buy");
  const [selectedChainId, setSelectedChainId] = useState<PayChainId>(1);
  const [selectedCurrency, setSelectedCurrency] = useState<PayCurrency>("ETH");
  const [inputAmount, setInputAmount] = useState("");
  
  const { user, setWalletAddress } = useAuthStore();

  // Investor & Reward Distribution Details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [optInUpdates, setOptInUpdates] = useState(true);
  const [showUserDetails, setShowUserDetails] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.name) setFullName(user.name);
      if (user.email) setEmail(user.email);
      setShowUserDetails(true);
    }
  }, [user]);

  // KYC modal & status
  const [isKycOpen, setIsKycOpen] = useState(false);
  const [kycStatus, setKycStatus] = useState<string | null>(null);

  // User purchases data
  const [userHistory, setUserHistory] = useState<any | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const { buy, reset, step, txHash, error, isConnected, address, nativeBalance } = useBuyBKG();

  // Load KYC status for connected wallet
  const fetchKycStatus = useCallback(async () => {
    if (!address) {
      setKycStatus(null);
      return;
    }
    try {
      const res = await fetch(`/api/kyc?wallet=${address}`);
      const data = await res.json();
      if (data && data.status) {
        setKycStatus(data.status);
      }
    } catch {
      // ignore
    }
  }, [address]);

  // Load purchases for connected wallet
  const fetchUserHistory = useCallback(async () => {
    if (!address) {
      setUserHistory(null);
      return;
    }
    try {
      setLoadingHistory(true);
      const res = await fetch(`/api/purchases/${address}`);
      if (res.ok) {
        const data = await res.json();
        setUserHistory(data);
      }
    } catch {
      // ignore
    } finally {
      setLoadingHistory(false);
    }
  }, [address]);

  useEffect(() => {
    if (address) {
      fetchKycStatus();
      fetchUserHistory();
    } else {
      setKycStatus(null);
      setUserHistory(null);
    }
  }, [address, fetchKycStatus, fetchUserHistory]);

  // Filter currencies for selected chain
  const availableCurrencies = CURRENCY_OPTIONS.filter((c) => c.chainId === selectedChainId);

  // Get rate for selected currency
  const getRate = (currency: PayCurrency): number => {
    if (currency === "USDT" || currency === "USDC") return 1;
    return (liveRates[currency as keyof typeof liveRates] as number) || 1;
  };

  const numAmount = parseFloat(inputAmount) || 0;
  const rate = getRate(selectedCurrency);
  const usdEquivalent = numAmount * rate;
  const calc = useMemo(() => calcBKG(usdEquivalent), [usdEquivalent]);

  const isStable = selectedCurrency === "USDT" || selectedCurrency === "USDC";
  const priceLabel = isStable
    ? `= $${numAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `≈ $${usdEquivalent.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const isLoading = !["idle", "success", "error"].includes(step);
  const isSuccess = step === "success";
  const isError = step === "error";

  const handleChainSelect = (cid: PayChainId) => {
    setSelectedChainId(cid);
    const first = CURRENCY_OPTIONS.find((c) => c.chainId === cid);
    if (first) setSelectedCurrency(first.id);
    setInputAmount("");
  };

  const handleBuy = async () => {
    await buy({
      currency: selectedCurrency,
      targetChainId: selectedChainId,
      amountInCurrency: numAmount,
      usdEquivalent,
      email: email.trim() || undefined,
      fullName: fullName.trim() || undefined,
      projectUpdatesOptIn: optInUpdates,
      walletAddress: address,
    });
    // Refresh history
    fetchUserHistory();
  };

  const presetOptions = useMemo(() => {
    if (selectedCurrency === "USDT" || selectedCurrency === "USDC") {
      return ["500", "1000", "2500", "5000"];
    }
    if (selectedCurrency === "ETH") {
      return ["0.5", "1", "2", "5"];
    }
    if (selectedCurrency === "BNB") {
      return ["2", "5", "10", "20"];
    }
    return ["25", "50", "100", "250"];
  }, [selectedCurrency]);

  const handleMax = () => {
    if (nativeBalance) {
      const match = nativeBalance.match(/[\d.]+/);
      if (match) {
        const val = parseFloat(match[0]);
        const maxVal = selectedCurrency === "ETH" || selectedCurrency === "BNB" || selectedCurrency === "AVAX"
          ? Math.max(0, val - 0.01)
          : val;
        setInputAmount(maxVal.toString());
        return;
      }
    }
    if (selectedCurrency === "ETH") setInputAmount("1");
    else if (selectedCurrency === "USDT" || selectedCurrency === "USDC") setInputAmount("2500");
    else if (selectedCurrency === "BNB") setInputAmount("5");
    else setInputAmount("50");
  };

  const explorerUrl = txHash
    ? `${EXPLORER_TX_URL[selectedChainId as keyof typeof EXPLORER_TX_URL]}${txHash}`
    : null;

  return (
    <>
      <div className={styles.widget}>
        {/* ── Top Tabs (Buy vs History) ── */}
        <div className={styles.topTabs}>
          <button
            type="button"
            className={`${styles.topTab} ${activeTab === "buy" ? styles.topTabActive : ""}`}
            onClick={() => setActiveTab("buy")}
          >
            Buy BKGT
          </button>
          <button
            type="button"
            className={`${styles.topTab} ${activeTab === "history" ? styles.topTabActive : ""}`}
            onClick={() => {
              setActiveTab("history");
              if (address) fetchUserHistory();
            }}
          >
            My Allocations & Rewards {userHistory?.purchaseCount ? `(${userHistory.purchaseCount})` : ""}
          </button>
        </div>

        {/* ── KYC Status Bar ── */}
        {isConnected && (
          <div className={styles.kycBar}>
            <span className={styles.kycStatusText}>
              <span>KYC:</span>
              <strong style={{
                color: kycStatus === "approved" ? "var(--success, #22C55E)" : kycStatus === "pending" ? "var(--gold)" : "var(--text-faint)"
              }}>
                {kycStatus === "approved"
                  ? "✓ Verified"
                  : kycStatus === "pending"
                  ? "● Pending Review"
                  : "○ Action Required"}
              </strong>
            </span>
            <button
              type="button"
              className={styles.kycLinkBtn}
              onClick={() => setIsKycOpen(true)}
            >
              {kycStatus === "approved" || kycStatus === "pending" ? "View KYC Details →" : "Complete KYC for Rewards →"}
            </button>
          </div>
        )}

        {activeTab === "buy" ? (
          <>
            {/* ── Header ── */}
            <div className={styles.widgetHeader}>
              <div>
                <h3 className={styles.widgetTitle}>Buy BKGT Tokens</h3>
                <p className={styles.widgetSub}>Phase 1 · $1.00 / BKGT · +25% Seed Bonus</p>
              </div>
              <span className={styles.liveBadge}>
                {liveRates.isLive ? `● LIVE ORACLE FEED` : "● VERIFIED BENCHMARK"}
              </span>
            </div>

            {/* ── Chain Selector ── */}
            <div className={styles.sectionLabel}>
              <span>SELECT NETWORK</span>
              <span style={{ fontSize: '9px', color: 'var(--gold-light)' }}>Multi-Chain Web3</span>
            </div>
            <div className={styles.chainTabs}>
              {CHAIN_GROUPS.map((chain) => {
                const isActive = selectedChainId === chain.chainId;
                const iconSymbol = chain.chainId === 1 ? "ETH" : chain.chainId === 56 ? "BNB" : "AVAX";
                return (
                  <button
                    key={chain.chainId}
                    type="button"
                    className={`${styles.chainTab} ${isActive ? styles.chainTabActive : ""}`}
                    onClick={() => handleChainSelect(chain.chainId)}
                  >
                    <TokenLogo symbol={iconSymbol} size={15} />
                    <span>{chain.label}</span>
                    {isActive && <span className={styles.chainDot} />}
                  </button>
                );
              })}
            </div>

            {/* ── Currency Selector ── */}
            <div className={styles.sectionLabel}>
              <span>PAY WITH ASSET</span>
              <span style={{ fontSize: '9px', color: '#10B981' }}>Zero Slippage</span>
            </div>
            <div className={styles.currencyRow}>
              {availableCurrencies.map((c) => {
                const rate = getRate(c.id);
                const rateLabel = c.isNative
                  ? `$${rate >= 1000 ? (rate / 1000).toFixed(2) + "k" : rate.toFixed(0)}`
                  : "$1.00";
                const key = `${c.id}-${c.chainId}`;
                const isActive = selectedCurrency === c.id && selectedChainId === c.chainId;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.currBtn} ${isActive ? styles.currBtnActive : ""}`}
                    onClick={() => { setSelectedCurrency(c.id); setInputAmount(""); }}
                  >
                    <TokenLogo symbol={c.id} size={22} />
                    <div className={styles.currMeta}>
                      <span className={styles.currSymbol}>{c.label}</span>
                      <span className={styles.currPrice}>{rateLabel}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ── Modern Web3 Swap Pod ── */}
            <div className={styles.swapContainer}>
              {/* Card 1: YOU PAY */}
              <div className={styles.swapCard}>
                <div className={styles.swapCardTop}>
                  <span className={styles.swapLabel}>YOU PAY</span>
                  <div className={styles.balanceRow}>
                    <span className={styles.balanceText}>
                      Balance: {isConnected && nativeBalance ? nativeBalance : `0.00 ${selectedCurrency}`}
                    </span>
                    <button type="button" onClick={handleMax} className={styles.maxBtn}>
                      MAX
                    </button>
                  </div>
                </div>

                <div className={styles.swapCardMiddle}>
                  <input
                    type="number"
                    className={styles.amountInput}
                    placeholder="0.00"
                    value={inputAmount}
                    onChange={(e) => setInputAmount(e.target.value)}
                    min="0"
                    step="any"
                    disabled={isLoading}
                    aria-label="Amount to pay"
                    inputMode="decimal"
                    enterKeyHint="done"
                  />
                  <div className={styles.tokenPill}>
                    <TokenLogo symbol={selectedCurrency} size={22} />
                    <span className={styles.tokenTicker}>{selectedCurrency}</span>
                    <span className={styles.tokenChainTag}>
                      {selectedChainId === 1 ? "ERC-20" : selectedChainId === 56 ? "BEP-20" : "AVAX-C"}
                    </span>
                  </div>
                </div>

                <div className={styles.swapCardBottom}>
                  <span className={styles.fiatEquiv}>
                    {numAmount > 0 ? `${priceLabel} USD` : `1 ${selectedCurrency} = $${rate.toLocaleString()} USD`}
                  </span>
                  <div className={styles.presetChips}>
                    {presetOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInputAmount(opt)}
                        className={styles.presetChip}
                      >
                        {selectedCurrency === "USDT" || selectedCurrency === "USDC" ? `$${opt}` : `+${opt}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Swap Arrow Divider */}
              <div className={styles.swapDividerWrap}>
                <div className={styles.swapDividerBtn}>
                  ↓
                </div>
              </div>

              {/* Card 2: YOU RECEIVE */}
              <div className={styles.receiveCard}>
                <div className={styles.receiveTop}>
                  <span className={styles.swapLabel}>YOU RECEIVE (PHASE 1 ALLOCATION)</span>
                  <span className={styles.bonusBadge}>+25% SEED BONUS</span>
                </div>

                <div className={styles.receiveMiddle}>
                  <span className={styles.receiveAmount}>
                    {calc.totalTokens > 0 ? calc.totalTokens.toLocaleString() : "0"}
                  </span>
                  <div className={styles.tokenPill} style={{ borderColor: "rgba(246, 217, 147, 0.45)" }}>
                    <TokenLogo symbol="BKGT" size={24} />
                    <span className={styles.tokenTicker} style={{ color: "var(--gold-light)" }}>BKGT</span>
                  </div>
                </div>

                <div className={styles.receiveBottom}>
                  <span>⚖️ Pure 24K Physical Gold Backing:</span>
                  <strong style={{ color: "var(--ivory)" }}>
                    {calc.goldGrams}g ({((Number(calc.goldGrams) || 0) / 31.1035).toFixed(2)} troy oz)
                  </strong>
                </div>
              </div>
            </div>

            {/* ── Calculation Summary (Institutional Allocation Receipt) ── */}
            {numAmount > 0 && (
              <div className={styles.calcBox}>
                <div className={styles.calcRow}>
                  <span>Base Token Allocation ($1.00 / BKGT)</span>
                  <span style={{ fontFamily: "var(--font-mono)" }}>{calc.baseTokens.toLocaleString()} BKGT</span>
                </div>
                <div className={styles.calcRow}>
                  <span>Seed Round Bonus (+25% Auto-Applied)</span>
                  <span className={styles.calcGold}>+{calc.bonusTokens.toLocaleString()} BKGT</span>
                </div>
                <div className={`${styles.calcRow} ${styles.calcTotal}`}>
                  <span>Total Tokens Credited</span>
                  <span className={styles.calcGold} style={{ fontSize: "15px" }}>{calc.totalTokens.toLocaleString()} BKGT</span>
                </div>
                <div className={styles.calcRow} style={{ fontSize: "11px", color: "var(--text-faint)", borderTop: "1px solid rgba(255, 255, 255, 0.06)", paddingTop: "6px" }}>
                  <span>Physical Bullion Entitlement</span>
                  <span style={{ color: "var(--gold-light)", fontFamily: "var(--font-mono)" }}>{calc.goldGrams}g Pure Gold (0.0197g / BKGT)</span>
                </div>
                {goldPriceInfo.nominalPrice && (
                  <div className={styles.calcRow} style={{ fontSize: "11px", color: "var(--text-faint)" }}>
                    <span>Nominal Gold Market Backing</span>
                    <span style={{ color: "#10B981", fontWeight: 600, fontFamily: "var(--font-mono)" }}>
                      ${(calc.totalTokens * goldPriceInfo.nominalPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                      {" "}(${goldPriceInfo.nominalPrice.toFixed(2)}/BKGT)
                    </span>
                  </div>
                )}
                <div className={styles.calcRow} style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  <span>Planned Third-Party Custody</span>
                  <span style={{ color: "var(--gold-light)" }}>Taurus (CH) + Gambit (MY) — post-pour</span>
                </div>
              </div>
            )}

            {/* ── Purchaser Details for Reward Distribution & Project Updates ── */}
            {!showUserDetails ? (
              <button
                type="button"
                className={styles.emailToggle}
                onClick={() => setShowUserDetails(true)}
              >
                + Add investor details for reward distribution & project updates
              </button>
            ) : (
              <div className={styles.userDetailsBox}>
                <div className={styles.userRow}>
                  <div className={styles.userInputGroup}>
                    <label className={styles.userInputLabel}>Full Legal Name</label>
                    <input
                      type="text"
                      className={styles.userInput}
                      placeholder="e.g. Alexander Vance"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      autoComplete="name"
                      enterKeyHint="next"
                    />
                  </div>
                  <div className={styles.userInputGroup}>
                    <label className={styles.userInputLabel}>Contact Email</label>
                    <input
                      type="email"
                      className={styles.userInput}
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      inputMode="email"
                      enterKeyHint="done"
                    />
                  </div>
                </div>
                <label className={styles.checkboxWrap}>
                  <input
                    type="checkbox"
                    checked={optInUpdates}
                    onChange={(e) => setOptInUpdates(e.target.checked)}
                  />
                  <span>Receive monthly gold vault audit updates & reward token distribution alerts</span>
                </label>
              </div>
            )}

            {/* ── Status Messages ── */}
            {isLoading && (
              <div className={styles.statusBox}>
                <span className={styles.spinner} />
                <span>{STEP_LABELS[step]}</span>
              </div>
            )}
            {isError && error && (
              <div className={styles.errorBox}>⚠ {error}</div>
            )}
            {isSuccess && (
              <div className={styles.successBox}>
                <span>✓ {calc.totalTokens.toLocaleString()} BKGT allocated & recorded!</span>
                {explorerUrl && (
                  <a href={explorerUrl} target="_blank" rel="noopener noreferrer" className={styles.explorerLink}>
                    View on explorer ↗
                  </a>
                )}
              </div>
            )}

            {/* ── CTA Button ── */}
            <div className={styles.ctaSection}>
              {!isConnected && !user?.walletAddress ? (
                <div className={styles.connectWrap}>
                  <ConnectButton label="Connect Wallet to Buy BKGT" />
                  <button
                    type="button"
                    className={styles.demoLinkBtn}
                    onClick={() => {
                      setWalletAddress('0x71C852e46b9a8D2930261947a5F849301Bc94e92');
                    }}
                  >
                    ⚡ Test without extension (Use Demo Wallet 0x71C8...4e92)
                  </button>
                </div>
              ) : isSuccess ? (
                <button type="button" className={styles.resetBtn} onClick={reset}>
                  Make Another Purchase
                </button>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
                  {!isConnected && user?.walletAddress && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 12px', background: 'rgba(201, 163, 90, 0.08)', borderRadius: 6, fontSize: 10, fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: 'var(--gold)' }}>⚡ Demo Wallet Linked: {user.walletAddress.slice(0, 6)}…{user.walletAddress.slice(-4)}</span>
                      <button
                        type="button"
                        onClick={() => setWalletAddress('')}
                        style={{ background: 'none', border: 'none', color: 'var(--text-faint)', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Unlink
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    className={styles.buyBtn}
                    disabled={isLoading || numAmount <= 0}
                    onClick={handleBuy}
                  >
                    {isLoading ? (
                      <><span className={styles.spinner} /> {STEP_LABELS[step]}</>
                    ) : (
                      `Buy ${calc.totalTokens > 0 ? calc.totalTokens.toLocaleString() + " BKGT" : "BKGT"} →`
                    )}
                  </button>
                </div>
              )}
              <p className={styles.securityNote}>
                Pre-production allocation · Non-custodial wallet connection · ETH / BNB / AVAX · Read Risk Disclosure before buying
              </p>
            </div>
          </>
        ) : (
          /* ── Tab: My Purchases & Reward Allocations ── */
          <div className={styles.purchasesContainer}>
            {!isConnected ? (
              <div className={styles.emptyState}>
                <p>Connect your Web3 wallet to inspect your BKGT token allocations, seed bonuses, and gold entitlements.</p>
                <div style={{ marginTop: 8 }}>
                  <ConnectButton label="Connect Wallet" />
                </div>
              </div>
            ) : loadingHistory ? (
              <div className={styles.emptyState}>
                <span className={styles.spinner} />
                <span>Loading your allocation ledger…</span>
              </div>
            ) : !userHistory || userHistory.purchaseCount === 0 ? (
              <div className={styles.emptyState}>
                <p>No token purchases found for {address?.slice(0, 6)}…{address?.slice(-4)}.</p>
                <button
                  type="button"
                  className={styles.topTabActive}
                  style={{ padding: "8px 16px", borderRadius: 6, cursor: "pointer" }}
                  onClick={() => setActiveTab("buy")}
                >
                  Participate in Pre-Sale Now →
                </button>
              </div>
            ) : (
              <>
                <div className={styles.statsOverview}>
                  <div className={styles.statCard}>
                    <span className={styles.statVal}>
                      {userHistory.totalBKGAllocated?.toLocaleString()}
                    </span>
                    <span className={styles.statLbl}>Total BKGT</span>
                  </div>
                  <div className={styles.statCard}>
                    <span className={styles.statVal}>
                      ${userHistory.totalUSDInvested?.toLocaleString()}
                    </span>
                    <span className={styles.statLbl}>USD Invested</span>
                  </div>
                  <div className={styles.statCard}>
                    <span className={styles.statVal}>
                      {userHistory.totalGoldGrams}g
                    </span>
                    <span className={styles.statLbl}>24K Gold</span>
                  </div>
                </div>

                <div className={styles.sectionLabel}>PURCHASE LEDGER ({userHistory.purchaseCount})</div>
                <div className={styles.historyList}>
                  {userHistory.purchases?.map((p: any) => {
                    const explorer = EXPLORER_TX_URL[p.chainId as keyof typeof EXPLORER_TX_URL];
                    return (
                      <div key={p.id} className={styles.historyItem}>
                        <div className={styles.historyTop}>
                          <span>
                            <strong>+{p.bkgAllocated?.toLocaleString()} BKGT</strong>
                            <span style={{ color: "var(--text-faint)", marginLeft: 6 }}>
                              ({p.amountPaid} {p.currency})
                            </span>
                          </span>
                          <span style={{ color: "var(--gold)" }}>{p.chainName}</span>
                        </div>
                        <div className={styles.historyBottom}>
                          <span>{new Date(p.createdAt).toLocaleDateString()}</span>
                          {explorer && p.txHash && (
                            <a
                              href={`${explorer}${p.txHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.historyLink}
                            >
                              Tx: {p.txHash.slice(0, 8)}… ↗
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Network info ── */}
        {isConnected && (
          <div className={styles.walletInfo}>
            <span>Connected: {address?.slice(0, 6)}…{address?.slice(-4)}</span>
            <span>Network: {CHAIN_NAMES[chainId as keyof typeof CHAIN_NAMES] || `Chain ${chainId}`}</span>
          </div>
        )}
      </div>

      {/* ── KYC Modal ── */}
      <KycModal
        isOpen={isKycOpen}
        onClose={() => setIsKycOpen(false)}
        onKycSubmitted={() => {
          fetchKycStatus();
          setIsKycOpen(false);
        }}
      />
    </>
  );
}