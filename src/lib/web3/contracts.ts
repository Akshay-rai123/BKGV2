import type { SupportedChainId } from "./chains";

// ── Presale Wallet (receives payments) ───────────────────────
// TODO: Replace with your actual presale wallet address
export const PRESALE_WALLET = "0x0000000000000000000000000000000000000001" as `0x${string}`;

// ── ERC-20 Token Addresses per Chain ─────────────────────────
export interface TokenAddresses {
  USDT: `0x${string}`;
  USDC: `0x${string}`;
}

export const TOKEN_ADDRESSES: Record<SupportedChainId, TokenAddresses> = {
  // Ethereum Mainnet
  1: {
    USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  },
  // BNB Smart Chain
  56: {
    USDT: "0x55d398326f99059fF775485246999027B3197955",
    USDC: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
  },
  // Avalanche C-Chain
  43114: {
    USDT: "0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7",
    USDC: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
  },
};

// ── BKG Token Defined Price (USD) ───────────────────────────
export const BKG_SEED_PRICE_USD = 1.00;
export const BKG_TOKEN_PRICE_USD = 1.00;
export const SEED_BONUS_PERCENT = 25;
export const GOLD_PER_TOKEN_GRAMS = 0.0197;
