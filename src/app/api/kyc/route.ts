import { NextRequest, NextResponse } from "next/server";
import { getDB, writeDB } from "@/lib/db";
import type { KYCRecord } from "@/lib/db/types";
import { randomUUID } from "crypto";

// POST /api/kyc — Submit KYC data
export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<KYCRecord>;
    if (!body.walletAddress || !body.fullName || !body.email || !body.country || !body.idType || !body.idNumber) {
      return NextResponse.json(
        { error: "Required: walletAddress, fullName, email, country, idType, idNumber" },
        { status: 400 }
      );
    }
    const db = getDB();
    const existing = db.kyc.find((k) => k.walletAddress.toLowerCase() === body.walletAddress!.toLowerCase());
    if (existing) {
      return NextResponse.json({ error: "KYC already submitted for this wallet", kyc: existing }, { status: 409 });
    }
    const kyc: KYCRecord = {
      id: randomUUID(),
      walletAddress: body.walletAddress.toLowerCase(),
      fullName: body.fullName,
      email: body.email,
      country: body.country,
      phone: body.phone || null,
      idType: body.idType,
      idNumber: body.idNumber,
      submittedAt: new Date().toISOString(),
      status: "pending",
      projectUpdatesOptIn: body.projectUpdatesOptIn ?? true,
      rewardAddress: body.rewardAddress ? body.rewardAddress.toLowerCase() : body.walletAddress.toLowerCase(),
    };
    writeDB((db) => ({ ...db, kyc: [...db.kyc, kyc] }));
    return NextResponse.json({ success: true, kyc }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/kyc]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/kyc?wallet=0x... — Get KYC status
export async function GET(req: NextRequest) {
  try {
    const wallet = req.nextUrl.searchParams.get("wallet");
    if (!wallet) return NextResponse.json({ error: "wallet param required" }, { status: 400 });
    const db = getDB();
    const kyc = db.kyc.find((k) => k.walletAddress.toLowerCase() === wallet.toLowerCase());
    if (!kyc) return NextResponse.json({ status: "not_submitted" });
    return NextResponse.json({ status: kyc.status, submittedAt: kyc.submittedAt, id: kyc.id });
  } catch (err) {
    console.error("[GET /api/kyc]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}