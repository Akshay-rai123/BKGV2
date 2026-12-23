import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface CachedPrice {
  goldSpot: number;
  source: string;
  timestamp: number;
}

let cache: CachedPrice | null = null;
const CACHE_TTL_MS = 30 * 1000; // 30 seconds cache

const TROY_OZ_TO_GRAMS = 31.1034768;
export const GOLD_PER_TOKEN_GRAMS = 0.0197;
export const BKG_DEFINED_PRICE_USD = 1.00;

async function fetchLiveGoldSpot(): Promise<{ goldSpot: number; source: string } | null> {
  // 1. Primary Source: gold-api.com
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch("https://api.gold-api.com/price/XAU", {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      const price = parseFloat(data.price);
      if (Number.isFinite(price) && price > 0) {
        return { goldSpot: price, source: "Gold-API (XAU/USD)" };
      }
    }
  } catch {
    // Proceed to fallback
  }

  // 2. Fallback Source: CoinGecko (PAXG / XAUT gold-backed spot)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=pax-gold,tether-gold&vs_currencies=usd",
      {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      }
    );
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      const paxg = data["pax-gold"]?.usd;
      const xaut = data["tether-gold"]?.usd;
      const price = paxg || xaut;
      if (Number.isFinite(price) && price > 0) {
        return { goldSpot: price, source: "CoinGecko (PAXG/XAUT 1oz Bullion)" };
      }
    }
  } catch {
    // Both failed
  }

  return null;
}

export async function GET() {
  const now = Date.now();
  let result: { goldSpot: number; source: string } | null = null;

  if (cache && now - cache.timestamp < CACHE_TTL_MS) {
    result = { goldSpot: cache.goldSpot, source: cache.source };
  } else {
    result = await fetchLiveGoldSpot();
    if (result) {
      cache = { ...result, timestamp: now };
    } else if (cache) {
      // Use last cached value if upstream is temporarily unreachable
      result = { goldSpot: cache.goldSpot, source: `${cache.source} (cached)` };
    }
  }

  if (!result) {
    return NextResponse.json(
      {
        success: false,
        error: "Real-time gold spot feed currently unavailable",
        isLive: false,
        bkgPrice: BKG_DEFINED_PRICE_USD,
        goldPerTokenGrams: GOLD_PER_TOKEN_GRAMS,
      },
      { status: 503 }
    );
  }

  const pricePerGram = result.goldSpot / TROY_OZ_TO_GRAMS;
  const nominalPrice = pricePerGram * GOLD_PER_TOKEN_GRAMS;
  const backingPremiumPercent = ((nominalPrice - BKG_DEFINED_PRICE_USD) / BKG_DEFINED_PRICE_USD) * 100;

  return NextResponse.json({
    success: true,
    isLive: true,
    goldSpot: Number(result.goldSpot.toFixed(2)),
    pricePerGram: Number(pricePerGram.toFixed(3)),
    goldPerTokenGrams: GOLD_PER_TOKEN_GRAMS,
    nominalPrice: Number(nominalPrice.toFixed(2)),
    bkgPrice: BKG_DEFINED_PRICE_USD,
    backingPremiumPercent: Number(backingPremiumPercent.toFixed(1)),
    source: result.source,
    updatedAt: new Date().toISOString(),
  });
}
