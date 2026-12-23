import { defineChain } from "viem";

// ── Supported Chains ─────────────────────────────────────────
export const mainnet = defineChain({
  id: 1,
  name: "Ethereum",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://eth.llamarpc.com"] },
  },
  blockExplorers: {
    default: { name: "Etherscan", url: "https://etherscan.io" },
  },
});

export const bsc = defineChain({
  id: 56,
  name: "BNB Smart Chain",
  nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://bsc-dataseed.binance.org"] },
  },
  blockExplorers: {
    default: { name: "BscScan", url: "https://bscscan.com" },
  },
});

export const avalanche = defineChain({
  id: 43114,
  name: "Avalanche",
  nativeCurrency: { name: "Avalanche", symbol: "AVAX", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://api.avax.network/ext/bc/C/rpc"] },
  },
  blockExplorers: {
    default: { name: "Snowtrace", url: "https://snowtrace.io" },
  },
});

export const SUPPORTED_CHAINS = [mainnet, bsc, avalanche] as const;

export type SupportedChainId = 1 | 56 | 43114;

export const CHAIN_NAMES: Record<SupportedChainId, string> = {
  1: "Ethereum",
  56: "BNB Smart Chain",
  43114: "Avalanche",
};

export const CHAIN_NATIVE_SYMBOL: Record<SupportedChainId, string> = {
  1: "ETH",
  56: "BNB",
  43114: "AVAX",
};

export const EXPLORER_TX_URL: Record<SupportedChainId, string> = {
  1: "https://etherscan.io/tx/",
  56: "https://bscscan.com/tx/",
  43114: "https://snowtrace.io/tx/",
};
