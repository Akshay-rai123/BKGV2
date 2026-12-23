import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";

// GET /api/stats — Public presale statistics
export async function GET() {
  try {
    const db = getDB();
    const totalUSD = db.purchases.reduce((s, p) => s + p.usdEquivalent, 0);
    const totalBKG = db.purchases.reduce((s, p) => s + p.bkgAllocated, 0);
    const uniqueInvestors = new Set(db.purchases.map((p) => p.walletAddress)).size;
    const hardCapUSD = 25_000_000;
    const percentRaised = ((totalUSD / hardCapUSD) * 100).toFixed(1);
    const chainBreakdown = db.purchases.reduce<Record<string, number>>((acc, p) => {
      acc[p.chainName] = (acc[p.chainName] || 0) + p.usdEquivalent;
      return acc;
    }, {});
    return NextResponse.json({
      totalRaisedUSD: totalUSD,
      hardCapUSD,
      percentRaised,
      totalBKGAllocated: totalBKG,
      uniqueInvestors,
      purchaseCount: db.purchases.length,
      chainBreakdown,
      phase: "Phase 1: Seed Round",
      pricePerBKG: 1.00,
    });
  } catch (err) {
    console.error("[GET /api/stats]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}