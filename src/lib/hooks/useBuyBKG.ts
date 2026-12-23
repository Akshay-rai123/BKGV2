"use client";

import { useState, useCallback } from "react";
import {
  useAccount,
  useChainId,
  useSendTransaction,
  useWriteContract,
  useWaitForTransactionReceipt,
  useSwitchChain,
  useBalance,
} from "wagmi";
import { parseUnits, parseEther, formatUnits } from "viem";
import { ERC20_ABI } from "@/lib/web3/abis";
import {
  PRESALE_WALLET,
  TOKEN_ADDRESSES,
  BKG_SEED_PRICE_USD,
  SEED_BONUS_PERCENT,
  GOLD_PER_TOKEN_GRAMS,
} from "@/lib/web3/contracts";
import type { SupportedChainId } from "@/lib/web3/chains";
import { CHAIN_NAMES, EXPLORER_TX_URL } from "@/lib/web3/chains";

export type PayCurrency = "ETH" | "BNB" | "AVAX" | "USDT" | "USDC";
export type PayChainId = 1 | 56 | 43114;

export type BuyStep =
  | "idle"
  | "connecting"
  | "switching_chain"
  | "approving"
  | "waiting_approve"
  | "sending"
  | "waiting_tx"
  | "recording"
  | "success"
  | "error";

interface BuyState {
  step: BuyStep;
  txHash: `0x${string}` | null;
  error: string | null;
  bkgAmount: number;
  bonusAmount: number;
  goldGrams: string;
}

// Which chain is required for each currency
export const CURRENCY_CHAIN: Record<PayCurrency, PayChainId> = {
  ETH: 1,
  USDT: 1,   // default ETH; user can override via chain picker
  USDC: 1,
  BNB: 56,
  AVAX: 43114,
};

// Is this currency a native token (no ERC-20 approve needed)?
const isNative = (currency: PayCurrency) =>
  currency === "ETH" || currency === "BNB" || currency === "AVAX";

// Compute BKG allocation
export function calcBKG(usdValue: number) {
  const baseTokens = Math.floor(usdValue / BKG_SEED_PRICE_USD);
  const bonusTokens = Math.floor(baseTokens * (SEED_BONUS_PERCENT / 100));
  const totalTokens = baseTokens + bonusTokens;
  const goldGrams = (totalTokens * GOLD_PER_TOKEN_GRAMS).toFixed(2);
  return { baseTokens, bonusTokens, totalTokens, goldGrams };
}

export function useBuyBKG() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChainAsync } = useSwitchChain();

  const { sendTransactionAsync } = useSendTransaction();
  const { writeContractAsync } = useWriteContract();

  const [state, setState] = useState<BuyState>({
    step: "idle",
    txHash: null,
    error: null,
    bkgAmount: 0,
    bonusAmount: 0,
    goldGrams: "0.00",
  });

  const { data: nativeBalance } = useBalance({ address });

  const reset = useCallback(() => {
    setState({ step: "idle", txHash: null, error: null, bkgAmount: 0, bonusAmount: 0, goldGrams: "0.00" });
  }, []);

  const buy = useCallback(
    async (params: {
      currency: PayCurrency;
      targetChainId: PayChainId;
      amountInCurrency: number;   // raw amount (e.g. 1.5 ETH or 500 USDT)
      usdEquivalent: number;
      walletAddress?: string;
      email?: string;
      fullName?: string;
      projectUpdatesOptIn?: boolean;
      rewardAddress?: string;
    }) => {
      const {
        currency,
        targetChainId,
        amountInCurrency,
        usdEquivalent,
        email,
        fullName,
        projectUpdatesOptIn = true,
        rewardAddress,
      } = params;

      const targetAddress = address || params.walletAddress;

      if (!targetAddress) {
        setState((s) => ({ ...s, step: "error", error: "Please connect your wallet first." }));
        return;
      }

      const isSimulated = !isConnected || !address;
      const calc = calcBKG(usdEquivalent);
      setState({
        step: "idle",
        txHash: null,
        error: null,
        bkgAmount: calc.totalTokens,
        bonusAmount: calc.bonusTokens,
        goldGrams: calc.goldGrams,
      });

      try {
        let txHash: `0x${string}`;

        if (isSimulated) {
          // ── Simulated flow for testing without browser extension ──
          setState((s) => ({ ...s, step: "sending" }));
          await new Promise((r) => setTimeout(r, 800));
          setState((s) => ({ ...s, step: "waiting_tx" }));
          await new Promise((r) => setTimeout(r, 800));
          txHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}` as `0x${string}`;
        } else {
          // ── Step 1: Switch chain if needed ──────────────────────
          if (chainId !== targetChainId) {
            setState((s) => ({ ...s, step: "switching_chain" }));
            await switchChainAsync({ chainId: targetChainId });
          }

          if (isNative(currency)) {
            // ── Step 2a: Native token send ─────────────────────────
            setState((s) => ({ ...s, step: "sending" }));
            const weiAmount = parseEther(amountInCurrency.toString());
            txHash = await sendTransactionAsync({
              to: PRESALE_WALLET,
              value: weiAmount,
              chainId: targetChainId,
            });
          } else {
            // ── Step 2b: ERC-20 approve + transfer ─────────────────
            const tokenAddress =
              TOKEN_ADDRESSES[targetChainId as SupportedChainId][currency as "USDT" | "USDC"];
            const decimals = currency === "USDT" || currency === "USDC" ? 6 : 18;
            const tokenAmount = parseUnits(amountInCurrency.toString(), decimals);

            // Approve presale wallet to spend tokens
            setState((s) => ({ ...s, step: "approving" }));
            await writeContractAsync({
              abi: ERC20_ABI,
              address: tokenAddress,
              functionName: "approve",
              args: [PRESALE_WALLET, tokenAmount],
              chainId: targetChainId,
            });

            // Transfer tokens
            setState((s) => ({ ...s, step: "sending" }));
            txHash = await writeContractAsync({
              abi: ERC20_ABI,
              address: tokenAddress,
              functionName: "transfer",
              args: [PRESALE_WALLET, tokenAmount],
              chainId: targetChainId,
            });
          }
        }

        setState((s) => ({ ...s, step: "waiting_tx", txHash }));

        // ── Step 3: Record to backend ──────────────────────────
        setState((s) => ({ ...s, step: "recording" }));
        await fetch("/api/purchases", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            walletAddress: targetAddress,
            txHash,
            chainId: targetChainId,
            chainName: CHAIN_NAMES[targetChainId as SupportedChainId],
            currency,
            amountPaid: amountInCurrency,
            usdEquivalent,
            bkgAllocated: calc.totalTokens,
            bonusTokens: calc.bonusTokens,
            goldGrams: calc.goldGrams,
            email: email || null,
            fullName: fullName || null,
            projectUpdatesOptIn,
            rewardAddress: rewardAddress || targetAddress,
            phase: "Phase 1: Seed Round",
            pricePerBKG: BKG_SEED_PRICE_USD,
          }),
        });

        setState((s) => ({ ...s, step: "success" }));
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message.includes("User rejected")
              ? "Transaction rejected by wallet."
              : err.message.slice(0, 120)
            : "Transaction failed.";
        setState((s) => ({ ...s, step: "error", error: msg }));
      }
    },
    [address, chainId, isConnected, sendTransactionAsync, switchChainAsync, writeContractAsync]
  );

  return {
    ...state,
    buy,
    reset,
    isConnected,
    address,
    chainId,
    nativeBalance: nativeBalance
      ? `${parseFloat(formatUnits(nativeBalance.value, nativeBalance.decimals)).toFixed(4)} ${nativeBalance.symbol}`
      : null,
  };
}
