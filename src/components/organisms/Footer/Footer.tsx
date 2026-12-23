'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import brandLogoDark from '@/assets/bkg-logo.png';
import brandLogoLight from '@/assets/bkg-logo-light.png';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Learn: [
    { href: '/#how-it-works', label: 'How it works' },
    { href: '/gold-assets', label: 'The Nevada mine & pipeline' },
    { href: '/tokenomics', label: 'Tokenomics & vesting' },
    { href: '/roadmap', label: 'Dated roadmap' },
  ],
  Proof: [
    { href: '/certifications', label: 'Certificates & audit status' },
    { href: '/documents', label: 'Public document vault' },
    { href: '/team', label: 'Team & partners' },
    { href: '/news', label: 'Company announcements' },
  ],
  Legal: [
    { href: '/legal/terms', label: 'Terms of Service' },
    { href: '/legal/privacy', label: 'Privacy Policy' },
    { href: '/legal/risk', label: 'Risk Disclosure' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedEmail = email.trim().toLowerCase();

    // RFC 5322 compliant regex check & length boundary
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

    if (!sanitizedEmail || sanitizedEmail.length > 254 || !emailRegex.test(sanitizedEmail)) {
      setError('Please provide a valid institutional email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className={styles.footer} aria-label="Site Footer">
      {/* Top Gold Gradient Line */}
      <div className={styles.topLine} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo} aria-label="Bober Khan Gold Home">
              <Image
                src={brandLogoDark}
                alt="Bober Khan Gold"
                className={`${styles.logoImg} ${styles.logoDark}`}
              />
              <Image
                src={brandLogoLight}
                alt="Bober Khan Gold"
                className={`${styles.logoImg} ${styles.logoLight}`}
              />
            </Link>

            <p className={styles.tagline}>
              Bober Khan Gold (BKG) — cyanide-free, water-free gold mining in Nevada. Pre-production tokens represent a forward claim targeting 0.0197g of gold per BKG after the first verified pour.
            </p>

            {/* Newsletter Subscription */}
            <div className={styles.newsletter}>
              <span className={styles.newsletterLabel}>PROJECT & AUDIT UPDATES</span>
              {subscribed ? (
                <div className={styles.newsletterSuccess}>
                  ✓ Subscribed to official Bober Khan Gold updates.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    maxLength={254}
                    required
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="done"
                    spellCheck="false"
                    className={styles.newsletterInput}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Subscribe
                  </button>
                </form>
              )}
              {error && (
                <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                  {error}
                </p>
              )}
            </div>

            {/* Verified Domain & Contact (official social profiles pending) */}
            <div className={styles.socialRow} style={{ flexWrap: 'wrap', gap: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <a href="mailto:institutional@bkgwealth.com" className={styles.link}>
                institutional@bkgwealth.com
              </a>
              <span aria-hidden="true">·</span>
              <span>bkgwealth.com</span>
            </div>
          </div>

          {/* Navigation Links Columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className={styles.linkGroup}>
              <h6 className={styles.groupTitle}>{group}</h6>
              <ul className={styles.linkList} role="list">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Corporate Identity & Registered Office Strip */}
        <div className={styles.corporateBar}>
          <div className={styles.corpItem}>
            <span className={styles.corpLabel}>REGISTERED ENTITY</span>
            <span className={styles.corpValue}>BOBER KHAN WEALTH HOLDINGS PTE. LTD.</span>
          </div>
          <div className={styles.corpDivider} aria-hidden="true" />
          <div className={styles.corpItem}>
            <span className={styles.corpLabel}>UEN (SINGAPORE)</span>
            <span className={styles.corpValueMono}>202430326M · ACRA Reg.</span>
          </div>
          <div className={styles.corpDivider} aria-hidden="true" />
          <div className={styles.corpItem}>
            <span className={styles.corpLabel}>REGISTERED OFFICE</span>
            <span className={styles.corpValue}>Thong Chai Building, 50 Chin Swee Road #09-004, Singapore 169874</span>
          </div>
          <div className={styles.corpDivider} aria-hidden="true" />
          <div className={styles.corpItem}>
            <span className={styles.corpLabel}>STATUS</span>
            <span className={styles.corpStatus}>
              <span className={styles.statusDot} /> Live Exempt Private Co.
            </span>
          </div>
        </div>

        {/* Bottom Legal & Compliance Strip */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomLeft}>
            <span className={styles.copy}>
              © {new Date().getFullYear()} Bober Khan Wealth Holdings Pte. Ltd. (UEN: 202430326M) · Official site: bkgwealth.com
            </span>
            <div className={styles.badgeLiveWrap}>
              <span className="badge badge-gold">Pre-Production Stage</span>
            </div>
          </div>

          <p className={styles.disclaimer}>
            As of December 2026, BKG tokens offered in the Seed Round represent a pre-production forward claim on future gold output — not vaulted bullion held today. Target 1:1 physical backing of 0.0197g per BKG activates only after first verified gold pour and deposit with regulated third-party custodians (Taurus Group in Switzerland and Gambit Custody in Malaysia). Those licenses cover the custodians, not Bober Khan Wealth Holdings Pte. Ltd. or the BKG token. Figures and projections on this site are informational only and do not constitute legal, tax, or investment advice. See our <Link href="/legal/risk" className={styles.link}>Risk Disclosure</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
