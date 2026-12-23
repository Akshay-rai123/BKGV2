"use client";

import { useState, useEffect, useCallback } from "react";

export interface TokenRates {
  ETH: number;
  BNB: number;
  AVAX: number;
  USDT: number;
  USDC: number;
  isLive: boolean;
  lastUpdated: string;
}

const FALLBACK_RATES: TokenRates = {
  ETH: 3450,
  BNB: 640,
  AVAX: 38,
  USDT: 1,
  USDC: 1,
  isLive: false,
  lastUpdated: "",
};

const COINGECKO_IDS: Record<string, string> = {
  ETH: "ethereum",
  BNB: "binancecoin",
  AVAX: "avalanche-2",
};

export function useTokenRates(refreshIntervalMs = 30000): TokenRates {
  const [rates, setRates] = useState<TokenRates>(FALLBACK_RATES);

  const fetchRates = useCallback(async () => {
    try {
      const ids = Object.values(COINGECKO_IDS).join(",");
      const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("CoinGecko fetch failed");
      const data: Record<string, { usd: number }> = await res.json();
      setRates({
        ETH: data["ethereum"]?.usd ?? FALLBACK_RATES.ETH,
        BNB: data["binancecoin"]?.usd ?? FALLBACK_RATES.BNB,
        AVAX: data["avalanche-2"]?.usd ?? FALLBACK_RATES.AVAX,
        USDT: 1,
        USDC: 1,
        isLive: true,
        lastUpdated: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      });
    } catch {
      setRates((prev) => ({ ...prev, isLive: false }));
    }
  }, []);

  useEffect(() => {
    fetchRates();
    const id = setInterval(fetchRates, refreshIntervalMs);
    return () => clearInterval(id);
  }, [fetchRates, refreshIntervalMs]);

  return rates;
}
