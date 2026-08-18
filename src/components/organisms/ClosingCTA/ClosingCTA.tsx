'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './ClosingCTA.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

export default function ClosingCTA() {
  const [copied, setCopied] = useState(false);
  const contractAddress = '0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E';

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
              <span className="badge badge-gold">INSTITUTIONAL GRADE DIGITAL GOLD</span>

              <h2 className={styles.heading}>
                Secure Your Claim on <span className="text-gold">Sovereign Physical Gold</span>
              </h2>

              <p className={styles.subtext}>
                Join institutional investors, treasury managers, and individuals holding
                blockchain-native gold backed 100% by audited bullion in regulated global vaults.
              </p>

              <div className={styles.btnRow}>
                <Link href="/dashboard" className="btn btn-primary btn-lg">
                  Launch Investor Dashboard
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link href="/documents" className="btn btn-outline btn-lg">
                  Download Whitepaper v2.1
                </Link>
              </div>

              {/* On-Chain Contract Verification Chip */}
              <div className={styles.contractChip}>
                <span className={styles.contractLabel}>VERIFIED SMART CONTRACT (ETHEREUM):</span>
                <code className={styles.contractCode}>{contractAddress}</code>
                <button
                  type="button"
                  onClick={copyContract}
                  className={styles.copyBtn}
                  aria-label="Copy smart contract address"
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
