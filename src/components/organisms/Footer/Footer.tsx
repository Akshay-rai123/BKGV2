'use client';

import { useState } from 'react';
import Link from 'next/link';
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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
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
              <div className={styles.logoBadge}>
                <span>BKG</span>
              </div>
              <span className={styles.logoName}>PLATFORM</span>
            </Link>

            <p className={styles.tagline}>
              Institutional gold mining operations bridged into an on-chain, 100% verified digital asset standard.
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
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={styles.newsletterInput}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Subscribe
                  </button>
                </form>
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

        {/* Bottom Legal & Compliance Strip */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomLeft}>
            <span className={styles.copy}>
              © {new Date().getFullYear()} BKG Platform Ltd. All rights reserved.
            </span>
            <div className={styles.badgeLiveWrap}>
              <span className="badge badge-live">BKGT Protocol Online</span>
            </div>
          </div>

          <p className={styles.disclaimer}>
            BKGT tokens represent a verifiable fractional claim on physical gold bullion stored in regulated vaults.
            Digital asset investments carry inherent risks. Physical audits provided by Bureau Veritas & SGS Group.
          </p>
        </div>
      </div>
    </footer>
  );
}
