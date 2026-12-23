'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './ClosingCTA.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { TOKEN, WHITEPAPER } from '@/lib/data/siteTruth';

export default function ClosingCTA() {
  const [copied, setCopied] = useState(false);
  const contractAddress = TOKEN.contractAddress;

  const copyContract = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={`section ${styles.section}`} aria-label="Closing Call to Action">
      <div className="container">
        <ScrollReveal scale>
          <SpotlightCard className={styles.ctaBox} spotlightColor="rgba(232, 184, 75, 0.25)">
            <div className={styles.ambientBeam} aria-hidden="true" />

            <div className={styles.content}>
              <span className="badge badge-gold">PRE-PRODUCTION SEED ROUND</span>

              <h2 className={styles.heading}>
                Ready to Review Eligibility &amp; <span className="text-gold">Back Cyanide-Free Gold?</span>
              </h2>

              <p className={styles.subtext}>
                Review our Risk Disclosure and 3-page Whitepaper Executive Summary before participating.
                Pre-production tokens represent a forward claim targeting 0.0197g of gold per BKG after the first verified pour.
              </p>

              <div className={styles.btnRow}>
                <Link href="/presale" className="btn btn-primary btn-lg">
                  Check eligibility &amp; buy BKG
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <a
                  href={WHITEPAPER.url}
                  download={WHITEPAPER.filename}
                  className="btn btn-outline btn-lg"
                >
                  Download Summary PDF ({WHITEPAPER.pageCount} pages)
                </a>
              </div>

              {/* Honest Contract Reference Chip (T6) */}
              <div className={styles.contractChip}>
                <span className={styles.contractLabel}>REFERENCE ADDRESS (EXPLORER VERIFICATION PENDING):</span>
                <code className={styles.contractCode}>{contractAddress}</code>
                <button
                  type="button"
                  onClick={copyContract}
                  className={styles.copyBtn}
                  aria-label="Copy reference contract address"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
