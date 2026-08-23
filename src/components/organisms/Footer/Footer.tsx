'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import brandLogo from '@/assets/bkg-logo.png';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Platform: [
    { href: '/gold-assets', label: 'Gold Reserves' },
    { href: '/tokenomics', label: 'Tokenomics' },
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/dashboard', label: 'Investor Dashboard' },
  ],
  Governance: [
    { href: '/team', label: 'Leadership & Board' },
    { href: '/certifications', label: 'Audits & Compliance' },
    { href: '/documents', label: 'Document Vault' },
    { href: '/news', label: 'News & Announcements' },
  ],
  Legal: [
    { href: '/legal/terms', label: 'Terms of Service' },
    { href: '/legal/privacy', label: 'Privacy Policy' },
    { href: '/legal/risk', label: 'Risk Disclosure' },
  ],
};

const SOCIALS = [
  { href: 'https://twitter.com', label: 'Twitter / X', icon: '𝕏' },
  { href: 'https://telegram.org', label: 'Telegram', icon: 'TG' },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: 'IN' },
  { href: 'https://github.com', label: 'GitHub', icon: 'GH' },
];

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
            <Link href="/" className={styles.logo} aria-label="BKG Home">
              <Image
                src={brandLogo}
                alt="BKG Sovereign Gold"
                height={42}
                className={styles.logoImg}
              />
            </Link>

            <p className={styles.tagline}>
              3Zero EcoMining™ — Zero Water, Zero Cyanide, Zero Waste. Proprietary TIRS green mining technology bridged with on-chain sovereign digital asset verification.
            </p>

            {/* Newsletter Subscription */}
            <div className={styles.newsletter}>
              <span className={styles.newsletterLabel}>GET QUARTERLY AUDIT ALERTS</span>
              {subscribed ? (
                <div className={styles.newsletterSuccess}>
                  ✓ Subscribed to official BKG reserve notifications.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                  <input
                    type="email"
                    placeholder="institutional@fund.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    maxLength={254}
                    required
                    autoComplete="email"
                    spellCheck="false"
                    className={styles.newsletterInput}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Subscribe
                  </button>
                </form>
              )}
              {error && (
                <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                  {error}
                </p>
              )}
            </div>

            {/* Social Icons */}
            <div className={styles.socialRow}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className={styles.socialBtn}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.icon}
                </a>
              ))}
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
              © {new Date().getFullYear()} Bober Khan Wealth Holdings Pte. Ltd. (UEN: 202430326M) & BKW Tech Pte Ltd. All rights reserved.
            </span>
            <div className={styles.badgeLiveWrap}>
              <span className="badge badge-live">3Zero Protocol Online</span>
            </div>
          </div>

          <p className={styles.disclaimer}>
            BKG tokens represent a verifiable fractional claim on physical gold bullion produced via the 3Zero EcoMining™ Total Integrated Recovery System (TIRS). Operating rights licensed to PSV Nevada Mining Corp. BOBER KHAN WEALTH HOLDINGS PTE. LTD. is an Exempt Private Company incorporated in Singapore under the Accounting and Corporate Regulatory Authority (ACRA). Digital asset investments carry inherent commodity risks.
          </p>
        </div>
      </div>
    </footer>
  );
}
