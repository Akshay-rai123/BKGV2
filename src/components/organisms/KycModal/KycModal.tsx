"use client";

import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import styles from "./KycModal.module.css";

interface KycModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKycSubmitted?: (record: any) => void;
}

const COUNTRIES = [
  "Singapore",
  "Switzerland",
  "United Arab Emirates",
  "United States (Accredited)",
  "United Kingdom",
  "Germany",
  "France",
  "Canada",
  "Australia",
  "Japan",
  "Hong Kong",
  "Monaco",
  "Liechtenstein",
  "Luxembourg",
  "Other / International",
];

export default function KycModal({ isOpen, onClose, onKycSubmitted }: KycModalProps) {
  const { address } = useAccount();

  const [walletAddress, setWalletAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Singapore");
  const [phone, setPhone] = useState("");
  const [idType, setIdType] = useState<"passport" | "national_id" | "drivers_license">("passport");
  const [idNumber, setIdNumber] = useState("");
  const [optInUpdates, setOptInUpdates] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [existingKyc, setExistingKyc] = useState<any | null>(null);
  const [successRecord, setSuccessRecord] = useState<any | null>(null);

  // Sync wallet address when connected
  useEffect(() => {
    if (address) {
      setWalletAddress(address);
      // Check existing KYC
      fetch(`/api/kyc?wallet=${address}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.status && data.status !== "not_submitted") {
            setExistingKyc(data);
          } else {
            setExistingKyc(null);
          }
        })
        .catch(() => {});
    }
  }, [address, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const activeWallet = walletAddress.trim() || address;
    if (!activeWallet) {
      setErrorMessage("Please enter or connect a valid EVM wallet address.");
      return;
    }
    if (!fullName.trim() || !email.trim() || !idNumber.trim()) {
      setErrorMessage("Please fill in all mandatory legal fields.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/kyc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          walletAddress: activeWallet,
          fullName: fullName.trim(),
          email: email.trim(),
          country,
          phone: phone.trim() || null,
          idType,
          idNumber: idNumber.trim(),
          projectUpdatesOptIn: optInUpdates,
          rewardAddress: activeWallet,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit KYC data.");
      }

      setSuccessRecord(data.kyc);
      if (onKycSubmitted) {
        onKycSubmitted(data.kyc);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Existing KYC Record Found */}
        {existingKyc && !successRecord ? (
          <div className={styles.successCard}>
            <div className={styles.successIcon}>✓</div>
            <h3 className={styles.successTitle}>Accreditation on File</h3>
            <p className={styles.successDesc}>
              This wallet address has already been submitted to the Sumsub & FINMA compliance gateway.
            </p>
            <div className={styles.detailsList}>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>STATUS</span>
                <span style={{ color: "var(--gold)", fontWeight: 600 }}>
                  {existingKyc.status?.toUpperCase() || "PENDING REVIEW"}
                </span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>REFERENCE ID</span>
                <span className={styles.detailVal}>{existingKyc.id?.slice(0, 14)}…</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>SUBMITTED AT</span>
                <span className={styles.detailVal}>
                  {new Date(existingKyc.submittedAt).toLocaleDateString()}
                </span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>BENEFICIARY WALLET</span>
                <span className={styles.detailVal}>
                  {address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "Connected"}
                </span>
              </div>
            </div>
            <button type="button" className={styles.doneBtn} onClick={onClose}>
              Close & Return to Pre-Sale
            </button>
          </div>
        ) : successRecord ? (
          /* Submission Success View */
          <div className={styles.successCard}>
            <div className={styles.successIcon}>✓</div>
            <h3 className={styles.successTitle}>KYC Details Submitted</h3>
            <p className={styles.successDesc}>
              Your investor details have been stored securely in our compliance vault. You are eligible for automated BKGT token allocations, reward distributions, and project updates.
            </p>
            <div className={styles.detailsList}>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>FULL NAME</span>
                <span className={styles.detailVal}>{successRecord.fullName}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>CONTACT EMAIL</span>
                <span className={styles.detailVal}>{successRecord.email}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>REWARD WALLET</span>
                <span className={styles.detailVal}>
                  {successRecord.walletAddress?.slice(0, 8)}…{successRecord.walletAddress?.slice(-6)}
                </span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailKey}>STATUS</span>
                <span style={{ color: "var(--success, #22C55E)", fontWeight: 600 }}>
                  {successRecord.status?.toUpperCase()}
                </span>
              </div>
            </div>
            <button type="button" className={styles.doneBtn} onClick={onClose}>
              Proceed to Purchase Tokens
            </button>
          </div>
        ) : (
          /* KYC Input Form */
          <>
            <div className={styles.header}>
              <span className={styles.badge}>FINMA & SUMSUB AML COMPLIANCE</span>
              <h2 className={styles.title}>Investor KYC & Accreditation</h2>
              <p className={styles.subtitle}>
                Store your investor details for token reward distribution, quarterly project updates, and institutional accreditation.
              </p>
            </div>

            {errorMessage && <div className={styles.errorBanner}>{errorMessage}</div>}

            <form className={styles.form} onSubmit={handleSubmit}>
              {/* Linked Wallet */}
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Beneficiary Wallet Address</label>
                {address ? (
                  <div className={styles.walletBadge}>
                    ✓ Connected: {address}
                  </div>
                ) : (
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="0x... (Your EVM wallet address)"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    required
                    autoComplete="off"
                    enterKeyHint="next"
                  />
                )}
              </div>

              {/* Full Name & Email */}
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Legal Full Name *</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g. Alexander Vance"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Official Email *</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="investor@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="next"
                  />
                </div>
              </div>

              {/* Country & Phone */}
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Country of Residence *</label>
                  <select
                    className={styles.select}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Phone Number (Optional)</label>
                  <input
                    type="tel"
                    className={styles.input}
                    placeholder="+1 555 019 2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                  />
                </div>
              </div>

              {/* ID Type & Document Number */}
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Identification Document *</label>
                  <select
                    className={styles.select}
                    value={idType}
                    onChange={(e) => setIdType(e.target.value as any)}
                  >
                    <option value="passport">International Passport</option>
                    <option value="national_id">National ID Card</option>
                    <option value="drivers_license">Driver&apos;s License</option>
                  </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Document ID Number *</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="e.g. N12345678"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    required
                    autoComplete="off"
                    enterKeyHint="done"
                  />
                </div>
              </div>

              {/* Opt-in check */}
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={optInUpdates}
                  onChange={(e) => setOptInUpdates(e.target.checked)}
                />
                <span>
                  Receive automatic project progress updates, monthly mine yield reports, and BKGT reward distribution alerts.
                </span>
              </label>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={submitting}
              >
                {submitting ? "Encrypting & Storing Data…" : "Submit KYC Verification Profile →"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
