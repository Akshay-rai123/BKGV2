"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import brandLogoDark from "@/assets/bkg-logo.png";
import brandLogoLight from "@/assets/bkg-logo-light.png";
import { useAuthStore } from "@/lib/store/authStore";
import styles from "../auth.module.css";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { sendOtp, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    const ok = await sendOtp(email);
    if (ok) {
      setSuccess(true);
      // Navigate after short delay so user reads the message
      setTimeout(() => router.push("/auth/reset-password"), 1800);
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

        <h1 className={styles.heading}>Reset password</h1>
        <p className={styles.subheading}>
          Enter your email and we&apos;ll send a 6-digit OTP to reset your password.
        </p>

        {error && (
          <div className={styles.errorBox} role="alert">
            <span>⚠</span> {error}
          </div>
        )}

        {success && (
          <div className={styles.successBox} role="status">
            <span>✓</span> OTP sent! Redirecting…
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="forgot-email" className={styles.label}>Email Address</label>
            <input
              id="forgot-email"
              type="email"
              className={styles.input}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={success}
              autoComplete="email"
              inputMode="email"
              enterKeyHint="done"
            />
          </div>

          <button
            id="forgot-submit-btn"
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading || success}
          >
            {isLoading ? <span className={styles.spinner} /> : null}
            {isLoading ? "Sending OTP…" : "Send OTP"}
          </button>
        </form>

        <div className={styles.footerLinks}>
          <Link href="/auth/login" className={styles.footerLink}>
            ← Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
