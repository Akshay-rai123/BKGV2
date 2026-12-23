"use client";

import { useState, useEffect, useCallback } from "react";

export interface GoldPriceState {
  isLive: boolean;
  isLoading: boolean;
  goldSpot: number | null;
  pricePerGram: number | null;
  nominalPrice: number | null; // Value of 0.0197g gold in USD (> $1.00)
  bkgPrice: number;            // Defined BKG token price = $1.00
  backingPremiumPercent: number | null;
  goldPerTokenGrams: number;
  source: string | null;
  updatedAt: string | null;
  error: string | null;
}

const INITIAL_STATE: GoldPriceState = {
  isLive: false,
  isLoading: true,
  goldSpot: null,
  pricePerGram: null,
  nominalPrice: null,
  bkgPrice: 1.00,
  backingPremiumPercent: null,
  goldPerTokenGrams: 0.0197,
  source: null,
  updatedAt: null,
  error: null,
};

export function useGoldPrice(refreshIntervalMs = 30000): GoldPriceState & { refetch: () => Promise<void> } {
  const [state, setState] = useState<GoldPriceState>(INITIAL_STATE);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("/api/gold-price", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && typeof data.goldSpot === "number") {
        setState({
          isLive: true,
          isLoading: false,
          goldSpot: data.goldSpot,
          pricePerGram: data.pricePerGram,
          nominalPrice: data.nominalPrice,
          bkgPrice: data.bkgPrice || 1.00,
          backingPremiumPercent: data.backingPremiumPercent,
          goldPerTokenGrams: data.goldPerTokenGrams || 0.0197,
          source: data.source,
          updatedAt: data.updatedAt,
          error: null,
        });
        return;
      }
      throw new Error(data.error || "Failed to load gold spot");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gold price unavailable";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        isLive: false,
        error: message,
      }));
    }
  }, []);

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, refreshIntervalMs);
    return () => clearInterval(interval);
  }, [fetchPrice, refreshIntervalMs]);

  return {
    ...state,
    refetch: fetchPrice,
  };
}
