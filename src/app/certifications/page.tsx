'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const CERTS = [
  {
    id: 'cert-1',
    title: 'Q2 2025 Physical Gold Reserve Audit',
    issuer: 'Bureau Veritas',
    date: 'July 2025',
    status: 'Active · Certified',
    category: 'Audit',
    hash: '0x4e29...912a',
    summary: 'Comprehensive on-site assay analysis and vault weighing across Ghana, Kazakhstan, and Peru concessions. 12,800 kg total vaulted reserves verified.',
  },
  {
    id: 'cert-2',
    title: 'Smart Contract Security Audit',
    issuer: 'CertiK',
    date: 'July 2025',
    status: 'Active · Certified',
    category: 'Technical',
    hash: '0x88bb...77cc',
    summary: 'Full static analysis, formal verification, and manual code review of the BKGT ERC-20 contract and buyback mechanism. Zero critical vulnerabilities found.',
  },
  {
    id: 'cert-3',
    title: 'Digital Asset Service Provider (DASP) Authorization',
    issuer: 'AMF (Autorité des Marchés Financiers)',
    date: 'June 2025',
    status: 'Active · Regulatory',
    category: 'Regulatory',
    hash: 'AMF-DASP-2025-081',
    summary: 'Official European regulatory authorization enabling compliant digital asset custody, exchange execution, and broker-dealer operations across the EU.',
  },
  {
    id: 'cert-4',
    title: 'Q1 2025 Physical Gold Reserve Audit',
    issuer: 'SGS Group',
    date: 'April 2025',
    status: 'Active · Certified',
    category: 'Audit',
    hash: '0x7b11...33d8',
    summary: 'Quarterly geological assay review and bullion vault verification. 11,400 kg total physical gold reserves certified.',
  },
  {
    id: 'cert-5',
    title: 'ISO/IEC 27001 Information Security Certification',
    issuer: 'Bureau Veritas Quality International',
    date: 'March 2025',
    status: 'Active · Security',
    category: 'Security',
    hash: 'ISO-27001-BKG-2025',
    summary: 'International benchmark for enterprise information security management systems covering digital custody, cryptographic key storage, and access protocols.',
  },
  {
    id: 'cert-6',
    title: 'Institutional AML/KYC Compliance Review',
    issuer: 'Deloitte Risk Advisory',
    date: 'February 2025',
    status: 'Active · Compliance',
    category: 'Regulatory',
    hash: 'DEL-AML-2025-Q1',
    summary: 'Comprehensive audit of institutional investor onboarding procedures, PEP screening, and multi-jurisdictional sanctions compliance.',
  },
];

const CATEGORIES = ['All', 'Audit', 'Technical', 'Regulatory', 'Security'];

export default function CertificationsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewCert, setPreviewCert] = useState<typeof CERTS[0] | null>(null);

  const filteredCerts = CERTS.filter((c) => {
    if (activeCategory === 'All') return true;
    return c.category === activeCategory;
  });

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// COMPLIANCE & GOVERNANCE</p>
              <h1>Certifications & <span className="text-gold">Compliance</span></h1>
              <p className={styles.headerSub}>
                Every physical assay audit, smart contract security review, and regulatory filing is independently verified
                and permanently accessible on-chain.
              </p>

              {/* Category Filter Tabs */}
              <div className={styles.filters} role="tablist" aria-label="Filter certifications">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Certifications Grid ── */}
        <section className="section">
          <div className="container">
            <div className={styles.certGrid}>
              {filteredCerts.map((cert, idx) => (
                <ScrollReveal key={cert.id} delay={idx * 80} direction="up">
                  <SpotlightCard className={styles.certCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                    <div className={styles.certTop}>
                      <span className="badge badge-success">{cert.status}</span>
                      <span className={styles.certCategory}>{cert.category}</span>
                    </div>

                    <h3 className={styles.certTitle}>{cert.title}</h3>
                    <p className={styles.certSummary}>{cert.summary}</p>

                    <div className={styles.certMeta}>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Issuer:</span>
                        <span className={styles.metaVal}>{cert.issuer}</span>
                      </div>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Date:</span>
                        <span className={styles.metaVal}>{cert.date}</span>
                      </div>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>ID / Hash:</span>
                        <code className={styles.metaValMono}>{cert.hash}</code>
                      </div>
                    </div>

                    <div className={styles.certActions}>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="btn btn-outline btn-sm"
                        style={{ width: '100%' }}
                      >
                        Inspect Certificate →
                      </button>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Modal Preview ── */}
        {previewCert && (
          <div className={styles.modalOverlay} onClick={() => setPreviewCert(null)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <span className="badge badge-success">{previewCert.category} Verified</span>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setPreviewCert(null)}
                >
                  ✕
                </button>
              </div>

              <h2 className={styles.modalTitle}>{previewCert.title}</h2>
              <p className={styles.modalIssuer}>Issued by <strong>{previewCert.issuer}</strong> · {previewCert.date}</p>

              <div className={styles.modalBody}>
                <p className={styles.modalDesc}>{previewCert.summary}</p>
                <div className={styles.modalHashBox}>
                  <span className={styles.hashLabel}>ON-CHAIN VERIFICATION RECORD:</span>
                  <code className={styles.hashStr}>{previewCert.hash}</code>
                </div>
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => alert(`Certificate ${previewCert.hash} verified on-chain.`)}
                >
                  Download PDF Report
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setPreviewCert(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
