import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/db";

// GET /api/purchases/[address] — User purchase history
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await params;
    if (!address || !address.startsWith("0x")) {
      return NextResponse.json({ error: "Invalid wallet address" }, { status: 400 });
    }
    const db = getDB();
    const userPurchases = db.purchases.filter(
      (p) => p.walletAddress.toLowerCase() === address.toLowerCase()
    );
    const totalBKG = userPurchases.reduce((s, p) => s + p.bkgAllocated, 0);
    const totalUSD = userPurchases.reduce((s, p) => s + p.usdEquivalent, 0);
    const totalGold = userPurchases.reduce((s, p) => s + parseFloat(p.goldGrams), 0);
    return NextResponse.json({
      walletAddress: address.toLowerCase(),
      purchaseCount: userPurchases.length,
      totalBKGAllocated: totalBKG,
      totalUSDInvested: totalUSD,
      totalGoldGrams: totalGold.toFixed(4),
      purchases: userPurchases,
    });
  } catch (err) {
    console.error("[GET /api/purchases/[address]]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}