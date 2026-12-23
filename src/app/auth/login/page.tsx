"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import brandLogoDark from "@/assets/bkg-logo.png";
import brandLogoLight from "@/assets/bkg-logo-light.png";
import { useAuthStore } from "@/lib/store/authStore";
import styles from "../auth.module.css";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    const ok = await login(email, password);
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
        {/* Logo */}
        <Link href="/" className={styles.logoWrap} aria-label="Bober Khan Gold Home">
          <Image src={brandLogoDark} alt="Bober Khan Gold" className={`${styles.logoImg} ${styles.logoDark}`} fetchPriority="high" />
          <Image src={brandLogoLight} alt="Bober Khan Gold" className={`${styles.logoImg} ${styles.logoLight}`} fetchPriority="high" />
          <span className={styles.logoSub}>Sovereign Gold Platform</span>
        </Link>

        <h1 className={styles.heading}>Welcome back</h1>
        <p className={styles.subheading}>Sign in to access your BKG investor account</p>

        {error && (
          <div className={styles.errorBox} role="alert">
            <span>⚠</span> {error}
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fieldGroup}>
            <label htmlFor="login-email" className={styles.label}>Email address</label>
            <input
              id="login-email"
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
            <label htmlFor="login-password" className={styles.label}>Password</label>
            <input
              id="login-password"
              type="password"
              className={styles.input}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              enterKeyHint="done"
            />
          </div>

          <div style={{ textAlign: "right", marginTop: "-6px" }}>
            <Link href="/auth/forgot-password" className={styles.footerLink} style={{ fontSize: 12 }}>
              Forgot password?
            </Link>
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            {isLoading ? <span className={styles.spinner} /> : null}
            {isLoading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className={styles.footerLinks}>
          <Link href="/auth/register" className={styles.footerLink}>
            Don&apos;t have an account? <span>Create one →</span>
          </Link>
          <Link href="/" className={styles.footerLink} style={{ fontSize: 11.5 }}>
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
