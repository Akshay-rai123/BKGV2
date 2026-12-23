"use client";

import { useState, FormEvent, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import brandLogoDark from "@/assets/bkg-logo.png";
import brandLogoLight from "@/assets/bkg-logo-light.png";
import { useAuthStore } from "@/lib/store/authStore";
import OtpInput from "@/components/atoms/OtpInput/OtpInput";
import styles from "../auth.module.css";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { verifyOtpAndReset, sendOtp, isLoading, error, clearError, otpEmail } = useAuthStore();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [success, setSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer <= 0) { setCanResend(true); return; }
    const id = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  const handleResend = async () => {
    if (!canResend || !otpEmail) return;
    clearError();
    await sendOtp(otpEmail);
    setResendTimer(60);
    setCanResend(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setConfirmError("");
    if (newPassword !== confirm) { setConfirmError("Passwords do not match"); return; }
    if (newPassword.length < 8) { setConfirmError("Min. 8 characters"); return; }
    const ok = await verifyOtpAndReset(otpEmail, otp, newPassword);
    if (ok) {
      setSuccess(true);
      setTimeout(() => router.push("/auth/login"), 2200);
    }
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <Link href="/" className={styles.logoWrap} aria-label="Bober Khan Gold Home">
          <Image src={brandLogoDark} alt="Bober Khan Gold" className={`${styles.logoImg} ${styles.logoDark}`} fetchPriority="high" />
          <Image src={brandLogoLight} alt="Bober Khan Gold" className={`${styles.logoImg} ${styles.logoLight}`} fetchPriority="high" />
          <span className={styles.logoSub}>Sovereign Gold Platform</span>
        </Link>

        <h1 className={styles.heading}>Enter OTP</h1>
        <p className={styles.subheading}>
          We sent a 6-digit code to{" "}
          <strong style={{ color: "var(--gold)" }}>{otpEmail || "your email"}</strong>
        </p>

        {error && (
          <div className={styles.errorBox} role="alert">
            <span>⚠</span> {error}
          </div>
        )}

        {success && (
          <div className={styles.successBox} role="status">
            <span>✓</span> Password reset! Redirecting to login…
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* 6-digit OTP */}
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Verification Code</label>
            <OtpInput
              value={otp}
              onChange={setOtp}
              error={!!error && error.includes("OTP")}
            />
            <div className={styles.otpRow}>
              <button
                type="button"
                className={styles.resendBtn}
                onClick={handleResend}
                disabled={!canResend}
                id="resend-otp-btn"
              >
                Resend code
              </button>
              {!canResend && (
                <span className={styles.resendTimer}>
                  {resendTimer}s
                </span>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="reset-password" className={styles.label}>New Password</label>
            <input
              id="reset-password"
              type="password"
              className={styles.input}
              placeholder="Min. 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              autoComplete="new-password"
              enterKeyHint="next"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="reset-confirm" className={styles.label}>Confirm Password</label>
            <input
              id="reset-confirm"
              type="password"
              className={`${styles.input} ${confirmError ? styles.inputError : ""}`}
              placeholder="Repeat new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              autoComplete="new-password"
              enterKeyHint="done"
            />
            {confirmError && <span className={styles.fieldError}>{confirmError}</span>}
          </div>

          <button
            id="reset-submit-btn"
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading || success || otp.replace(/\s/g, "").length < 6}
          >
            {isLoading ? <span className={styles.spinner} /> : null}
            {isLoading ? "Resetting…" : "Reset Password"}
          </button>
        </form>

        <div className={styles.footerLinks}>
          <Link href="/auth/forgot-password" className={styles.footerLink}>
            ← Resend to different email
          </Link>
        </div>
      </div>
    </div>
  );
}
