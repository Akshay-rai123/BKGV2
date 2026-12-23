import { NextRequest, NextResponse } from "next/server";
import { getDB, writeDB } from "@/lib/db";
import type { Purchase } from "@/lib/db/types";
import { randomUUID } from "crypto";

// ── POST /api/purchases — Record a new token purchase ────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Purchase>;

    // Validate required fields
    if (!body.walletAddress || !body.txHash || !body.chainId || !body.bkgAllocated) {
      return NextResponse.json(
        { error: "Missing required fields: walletAddress, txHash, chainId, bkgAllocated" },
        { status: 400 }
      );
    }

    // Check for duplicate tx
    const db = getDB();
    const exists = db.purchases.find((p) => p.txHash === body.txHash);
    if (exists) {
      return NextResponse.json({ error: "Transaction already recorded", purchase: exists }, { status: 409 });
    }

    const purchase: Purchase = {
      id: randomUUID(),
      walletAddress: body.walletAddress.toLowerCase(),
      txHash: body.txHash,
      chainId: body.chainId,
      chainName: body.chainName || "Unknown",
      currency: body.currency || "ETH",
      amountPaid: body.amountPaid || 0,
      usdEquivalent: body.usdEquivalent || 0,
      bkgAllocated: body.bkgAllocated,
      bonusTokens: body.bonusTokens || 0,
      goldGrams: body.goldGrams || "0.00",
      phase: body.phase || "Phase 1: Seed Round",
      pricePerBKG: body.pricePerBKG || 1.00,
      email: body.email || null,
      fullName: body.fullName || null,
      projectUpdatesOptIn: body.projectUpdatesOptIn ?? true,
      rewardAddress: body.rewardAddress || null,
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    writeDB((db) => ({ ...db, purchases: [...db.purchases, purchase] }));

    return NextResponse.json({ success: true, purchase }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/purchases]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ── GET /api/purchases — All purchases (admin) ───────────────
export async function GET() {
  try {
    const db = getDB();
    const total = db.purchases.reduce((s, p) => s + p.usdEquivalent, 0);
    const totalBKG = db.purchases.reduce((s, p) => s + p.bkgAllocated, 0);
    return NextResponse.json({
      count: db.purchases.length,
      totalRaisedUSD: total,
      totalBKGAllocated: totalBKG,
      purchases: db.purchases,
    });
  } catch (err) {
    console.error("[GET /api/purchases]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
