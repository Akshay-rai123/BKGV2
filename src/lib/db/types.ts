// ── Purchase Record ──────────────────────────────────────────
export interface Purchase {
  id: string;                   // uuid
  walletAddress: string;
  txHash: string;
  chainId: number;
  chainName: string;
  currency: string;             // ETH | BNB | AVAX | USDT | USDC
  amountPaid: number;           // in currency unit
  usdEquivalent: number;
  bkgAllocated: number;
  bonusTokens: number;
  goldGrams: string;
  phase: string;
  pricePerBKG: number;
  email: string | null;
  fullName: string | null;
  projectUpdatesOptIn?: boolean;
  rewardAddress?: string | null;
  createdAt: string;            // ISO timestamp
  status: "pending" | "confirmed" | "failed";
}

// ── KYC Record ───────────────────────────────────────────────
export interface KYCRecord {
  id: string;
  walletAddress: string;
  fullName: string;
  email: string;
  country: string;
  phone: string | null;
  idType: "passport" | "national_id" | "drivers_license";
  idNumber: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  projectUpdatesOptIn?: boolean;
  rewardAddress?: string | null;
}

// ── DB Shape ─────────────────────────────────────────────────
export interface DB {
  purchases: Purchase[];
  kyc: KYCRecord[];
}
