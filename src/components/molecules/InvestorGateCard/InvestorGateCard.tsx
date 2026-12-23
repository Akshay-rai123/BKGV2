'use client';

import React from 'react';
import Link from 'next/link';
import styles from './InvestorGateCard.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';

interface InvestorGateCardProps {
  title: string;
  subtitle: string;
  bulletPoints?: string[];
  redirectPath?: string;
  previewLabel?: string;
  isPreviewOpen?: boolean;
  onTogglePreview?: () => void;
}

export default function InvestorGateCard({
  title,
  subtitle,
  bulletPoints = [],
  redirectPath = '/dashboard',
  previewLabel = 'Preview Summary Mode',
  isPreviewOpen = false,
  onTogglePreview,
}: InvestorGateCardProps) {
  const loginUrl = `/auth/login?redirect=${encodeURIComponent(redirectPath)}`;
  const registerUrl = `/auth/register?redirect=${encodeURIComponent(redirectPath)}`;

  return (
    <div className={styles.gateWrapper}>
      <SpotlightCard className={styles.gateCard} spotlightColor="rgba(200, 151, 58, 0.25)">
        <div className={styles.badgeRow}>
          <span className="badge badge-gold">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" style={{ marginRight: '5px' }}>
              <path d="M4 6V4a4 4 0 0 1 8 0v2h1a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2zm2 0h4V4a2 2 0 0 0-4 0v2zm2 4a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0-1-1z" />
            </svg>
            INSTITUTIONAL ACCESS GATED
          </span>
          <span className={styles.secNotice}>Accredited & KYC Protected</span>
        </div>

        <h3 className={styles.gateTitle}>{title}</h3>
        <p className={styles.gateSubtitle}>{subtitle}</p>

        {bulletPoints.length > 0 && (
          <div className={styles.bulletList}>
            {bulletPoints.map((item, idx) => (
              <div key={idx} className={styles.bulletItem}>
                <span className={styles.bulletCheck}>🔒</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}

        <div className={styles.actionsRow}>
          <Link href={loginUrl} className="btn btn-primary">
            Sign In with Investor Account →
          </Link>
          <Link href={registerUrl} className="btn btn-outline">
            Create Account
          </Link>
          {onTogglePreview && (
            <button
              type="button"
              onClick={onTogglePreview}
              className={styles.previewBtn}
              aria-label={previewLabel}
            >
              {isPreviewOpen ? 'Hide Preview ↑' : `${previewLabel} ↓`}
            </button>
          )}
        </div>

        <p className={styles.footnote}>
          Are you a prospective investor? Sign in or register in under 30 seconds to view unconstrained institutional models, audited holdings, and concession data.
        </p>
      </SpotlightCard>
    </div>
  );
}
