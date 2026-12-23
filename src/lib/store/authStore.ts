import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  walletAddress?: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  walletAddress?: string;
  holdingsBKG: number;
  bonusTokens: number;
  goldGrams: number;
  usdValue: number;
  kycStatus: "approved" | "pending" | "not_submitted";
}

interface AuthState {
  user: AuthUser | null;
  accounts: StoredAccount[];
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  otpSent: boolean;
  otpEmail: string;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setWalletAddress: (address: string) => void;
  syncUserHoldings: (customAddress?: string) => Promise<void>;
  sendOtp: (email: string) => Promise<boolean>;
  verifyOtpAndReset: (email: string, otp: string, newPassword: string) => Promise<boolean>;
  clearError: () => void;
}

const DEFAULT_HOLDINGS = {
  holdingsBKG: 75000,
  bonusTokens: 15000,
  goldGrams: 1477.5,
  usdValue: 3750,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      isAuthenticated: false,
      isLoading: false,
      error: null,
      otpSent: false,
      otpEmail: "",

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((r) => setTimeout(r, 600));
          const cleanEmail = email.trim().toLowerCase();
          if (!cleanEmail || !password) throw new Error("Please enter both email and password.");

          const state = get();
          const existing = state.accounts.find((a) => a.email.toLowerCase() === cleanEmail);

          if (existing) {
            if (existing.password !== password) {
              throw new Error("Invalid password for this account.");
            }
          }

          const userName = existing ? existing.name : cleanEmail.split("@")[0];

          const user: AuthUser = {
            id: existing ? existing.id : "user-" + Date.now(),
            email: cleanEmail,
            name: userName,
            walletAddress: existing?.walletAddress || undefined,
            holdingsBKG: DEFAULT_HOLDINGS.holdingsBKG,
            bonusTokens: DEFAULT_HOLDINGS.bonusTokens,
            goldGrams: DEFAULT_HOLDINGS.goldGrams,
            usdValue: DEFAULT_HOLDINGS.usdValue,
            kycStatus: "pending",
          };

          // Save account if new
          const updatedAccounts = existing
            ? state.accounts
            : [...state.accounts, { id: user.id, name: userName, email: cleanEmail, password, createdAt: new Date().toISOString() }];

          set({ user, accounts: updatedAccounts, isAuthenticated: true, isLoading: false });

          // Attempt to sync purchases in background
          void get().syncUserHoldings();

          return true;
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Login failed";
          set({ error: message, isLoading: false });
          return false;
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((r) => setTimeout(r, 600));
          const cleanEmail = email.trim().toLowerCase();
          const cleanName = name.trim();

          if (!cleanName || !cleanEmail || !password) {
            throw new Error("Full name, email address, and password are required.");
          }
          if (password.length < 6) {
            throw new Error("Password must be at least 6 characters.");
          }

          const state = get();
          const existing = state.accounts.find((a) => a.email.toLowerCase() === cleanEmail);
          if (existing) {
            throw new Error("An investor account with this email already exists. Please sign in.");
          }

          const newAccount: StoredAccount = {
            id: "user-" + Date.now(),
            name: cleanName,
            email: cleanEmail,
            password,
            createdAt: new Date().toISOString(),
          };

          const user: AuthUser = {
            id: newAccount.id,
            email: cleanEmail,
            name: cleanName,
            holdingsBKG: DEFAULT_HOLDINGS.holdingsBKG,
            bonusTokens: DEFAULT_HOLDINGS.bonusTokens,
            goldGrams: DEFAULT_HOLDINGS.goldGrams,
            usdValue: DEFAULT_HOLDINGS.usdValue,
            kycStatus: "not_submitted",
          };

          set({
            user,
            accounts: [...state.accounts, newAccount],
            isAuthenticated: true,
            isLoading: false,
          });

          void get().syncUserHoldings();
          return true;
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Registration failed";
          set({ error: message, isLoading: false });
          return false;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
      },

      setWalletAddress: (address: string) => {
        const user = get().user;
        if (user) {
          set({ user: { ...user, walletAddress: address } });
          void get().syncUserHoldings(address);
        }
      },

      syncUserHoldings: async (customAddress?: string) => {
        const user = get().user;
        if (!user) return;

        const addr = customAddress || user.walletAddress;
        let totalTokens = user.holdingsBKG || DEFAULT_HOLDINGS.holdingsBKG;
        let totalBonus = user.bonusTokens || DEFAULT_HOLDINGS.bonusTokens;
        let totalGold = user.goldGrams || DEFAULT_HOLDINGS.goldGrams;
        let totalUSD = user.usdValue || DEFAULT_HOLDINGS.usdValue;
        let kycStatus = user.kycStatus;

        try {
          // 1. Check purchases by wallet if available
          if (addr) {
            const pRes = await fetch(`/api/purchases/${addr}`);
            if (pRes.ok) {
              const pData = await pRes.json();
              if (pData && pData.purchaseCount > 0) {
                totalTokens = pData.totalBKGAllocated;
                totalUSD = pData.totalUSDInvested;
                totalGold = parseFloat(pData.totalGoldGrams);
                totalBonus = Math.floor(totalTokens * 0.2);
              }
            }

            // 2. Check KYC status
            const kRes = await fetch(`/api/kyc?wallet=${addr}`);
            if (kRes.ok) {
              const kData = await kRes.json();
              if (kData?.status && kData.status !== "not_submitted") {
                kycStatus = kData.status;
              }
            }
          }

          set({
            user: {
              ...user,
              walletAddress: addr,
              holdingsBKG: totalTokens,
              bonusTokens: totalBonus,
              goldGrams: totalGold,
              usdValue: totalUSD,
              kycStatus,
            },
          });
        } catch {
          // Keep existing values on error
        }
      },

      sendOtp: async (email) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((r) => setTimeout(r, 600));
          if (!email) throw new Error("Email is required");
          set({ otpSent: true, otpEmail: email, isLoading: false });
          return true;
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Failed to send OTP";
          set({ error: message, isLoading: false });
          return false;
        }
      },

      verifyOtpAndReset: async (email, otp, newPassword) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((r) => setTimeout(r, 600));
          if (otp.length !== 6) throw new Error("Invalid OTP — must be 6 digits");
          if (!newPassword || newPassword.length < 6) throw new Error("Password must be at least 6 characters");

          const state = get();
          const cleanEmail = email.trim().toLowerCase();
          const updatedAccounts = state.accounts.map((a) =>
            a.email.toLowerCase() === cleanEmail ? { ...a, password: newPassword } : a
          );

          set({ accounts: updatedAccounts, otpSent: false, otpEmail: "", isLoading: false });
          return true;
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Password reset failed";
          set({ error: message, isLoading: false });
          return false;
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "bkg-auth-v2",
      partialize: (state) => ({
        user: state.user,
        accounts: state.accounts,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
