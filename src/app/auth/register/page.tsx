"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import brandLogoDark from "@/assets/bkg-logo.png";
import brandLogoLight from "@/assets/bkg-logo-light.png";
import { useAuthStore } from "@/lib/store/authStore";
import styles from "../auth.module.css";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setConfirmError("");
    if (password !== confirm) {
      setConfirmError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setConfirmError("Password must be at least 8 characters");
      return;
    }
    const ok = await register(name, email, password);
    if (ok) {
      const redirect = typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("redirect") || "/dashboard"
        : "/dashboard";
      router.push(redirect);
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

        <h1 className={styles.heading}>Create account</h1>
        <p className={styles.subheading}>Join the BKG gold-backed token pre-sale</p>

        {error && (
          <div className={styles.errorBox} role="alert">
            <span>⚠</span> {error}
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="reg-name" className={styles.label}>Full Name</label>
            <input
              id="reg-name"
              type="text"
              className={styles.input}
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              enterKeyHint="next"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="reg-email" className={styles.label}>Email Address</label>
            <input
              id="reg-email"
              type="email"
              className={styles.input}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              inputMode="email"
              enterKeyHint="next"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="reg-password" className={styles.label}>Password</label>
            <input
              id="reg-password"
              type="password"
              className={styles.input}
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              enterKeyHint="next"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="reg-confirm" className={styles.label}>Confirm Password</label>
            <input
              id="reg-confirm"
              type="password"
              className={`${styles.input} ${confirmError ? styles.inputError : ""}`}
              placeholder="Repeat password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              autoComplete="new-password"
              enterKeyHint="done"
            />
            {confirmError && <span className={styles.fieldError}>{confirmError}</span>}
          </div>

          <button
            id="register-submit-btn"
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            {isLoading ? <span className={styles.spinner} /> : null}
            {isLoading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <div className={styles.footerLinks}>
          <Link href="/auth/login" className={styles.footerLink}>
            Already have an account? <span>Sign in →</span>
          </Link>
          <Link href="/" className={styles.footerLink} style={{ fontSize: 11.5 }}>
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
