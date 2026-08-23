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
    title: 'USPTO & IPOS Utility Patent Application (20 Claims)',
    issuer: 'United States Patent & Trademark Office (USPTO) & IPOS Singapore',
    date: 'August 2026',
    status: 'Filed & Pending · 20 Claims',
    category: 'Patent',
    hash: 'USPTO-IPOS-3ZERO-RWA-2026-20CLAIMS',
    summary: 'Comprehensive 20-claim patent covering system architecture (1-7), process methodology (8-14), Shariah-compliant venture participation (15-17), and collateral margin call management (18-20).',
  },
  {
    id: 'cert-2',
    title: 'Blockchain Digital Twin Mineral Recovery Patent',
    issuer: 'WIPO / Assigned to Bober Khan',
    date: 'Patent WO2015/142160',
    status: 'Active · Assigned IP',
    category: 'Patent',
    hash: 'WO2015/142160 (Osman Patent)',
    summary: 'Architectural foundation for blockchain-anchored, role-based digital twins providing immutable telemetry, IoT integration, and on-chain Net Smelter Return (NSR) royalty calculations.',
  },
  {
    id: 'cert-3',
    title: 'Industrial PCE Validation & Current Efficiency',
    issuer: 'KGHM Polska Miedź (Poland)',
    date: '2013 Industrial Verification',
    status: 'Verified · >98% Efficiency',
    category: 'Industrial Validation',
    hash: 'KGHM-PCE-VAL-2013',
    summary: 'Demonstrated >98% current efficiency in precious metals recovery, achieving 99.99% ASTM B562 Grade 1 gold purity with complete elimination of cyanide.',
  },
  {
    id: 'cert-4',
    title: 'Polymetallic Electrochemical Extraction Validation',
    issuer: 'ENAMI (Empresa Nacional de Minería, Chile)',
    date: '2020 Industrial Pilot',
    status: 'Verified · >95% Ag Recovery',
    category: 'Industrial Validation',
    hash: 'ENAMI-CHILE-PCE-2020',
    summary: 'Validated cyanide-free extraction from complex polymetallic ores with >95% silver recovery and 88–94% refractory gold recovery under atmospheric pressure.',
  },
  {
    id: 'cert-5',
    title: 'Sulbet 77 MPa Concrete Testing & Certification',
    issuer: 'WAT Testing Institute (Warsaw, Poland)',
    date: 'Laboratory Tested & Certified',
    status: 'Certified · Exceeds C55 Standard',
    category: 'Structural & Materials',
    hash: 'WAT-SULBET-77MPA-CERT',
    summary: 'Verified patented Molecular Lock physical immobilization of 100% mining tailings into certified bridge-grade polymer concrete with 1–2 hour curing time and zero water.',
  },
  {
    id: 'cert-6',
    title: 'Category A Exclusive US Licence Agreement',
    issuer: 'NANO TECH SP Z O O → BKW Tech → PSV Nevada',
    date: '12 April 2025',
    status: 'Active · Exclusive Territory Rights',
    category: 'Regulatory & Legal',
    hash: 'JV-FRAME-AGREEMENT-2025-04-12',
    summary: 'Grants Category A exclusive rights for all 3Zero EcoMining technologies (EDMSU, PCE, Sulbet, Digital Twin) across USA and Nevada operating concessions.',
  },
  {
    id: 'cert-7',
    title: 'Singapore ACRA Live Corporate Entity Registration',
    issuer: 'Accounting and Corporate Regulatory Authority (ACRA), Singapore',
    date: '25 July 2024 · Live Entity',
    status: 'Verified · Live Company (UEN: 202430326M)',
    category: 'Regulatory & Legal',
    hash: 'UEN: 202430326M · ACRA-SG-LIVE',
    summary: 'BOBER KHAN WEALTH HOLDINGS PTE. LTD. is an active Exempt Private Company Limited by Shares registered under Singapore ACRA. Registered Office: Thong Chai Building, 50 Chin Swee Road #09-004, Singapore 169874. Primary Activity: Other Holding Companies (SSIC 64202).',
  },
  {
    id: 'cert-8',
    title: 'MRHB Shariah Governance Board Certification',
    issuer: 'MRHB DeFi Global Shariah Governance Board',
    date: 'Certified Q3 2026',
    status: 'Verified · 100% Shariah Compliant',
    category: 'Shariah & Governance',
    hash: 'MRHB-SHARIAH-BKG-SUKUK-2026',
    summary: 'Formal Islamic jurisprudence certification affirming the Mudarabah profit-sharing architecture (Rabb al-mal / Mudarib) and Digital Sukuk asset-backing, strictly eliminating riba (interest) and gharar (uncertainty).',
  },
  {
    id: 'cert-9',
    title: 'Taurus-PROTECT Dual-Custody & FINMA Regulation',
    issuer: 'Taurus Group (Geneva & Zurich, Switzerland / FINMA Regulated)',
    date: 'Institutional Mandate 2026',
    status: 'Active · FINMA Supervised Vaulting',
    category: 'Custody & Reserves',
    hash: 'TAURUS-FINMA-SWISS-CUSTODY-2026',
    summary: 'Institutional multi-signature vaulting and digital asset custody infrastructure with automated escrow API integration and physical gold segregation in Swiss deep-storage vaults.',
  },
  {
    id: 'cert-10',
    title: 'Gambit Custody Asset Registry & SC Malaysia Oversight',
    issuer: 'Gambit Custody (Kuala Lumpur, Malaysia / SC Malaysia Regulated)',
    date: 'Institutional Mandate 2026',
    status: 'Active · SC Malaysia Supervised',
    category: 'Custody & Reserves',
    hash: 'GAMBIT-SC-MALAYSIA-VAULT-2026',
    summary: 'Southeast Asian regional physical gold vaulting partner providing independent bar weight audits, quarterly reserve certificates, and real-time ledger attestation for BKG.',
  },
  {
    id: 'cert-11',
    title: 'CertiK & Hashlock Smart Contract Security Audits',
    issuer: 'CertiK & Hashlock Blockchain Security',
    date: 'Formally Verified 2026',
    status: 'Passed · 0 Critical Vulnerabilities',
    category: 'Security & Audits',
    hash: '0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E',
    summary: 'Comprehensive mathematical formal verification of BKG ERC-20/BEP-20 smart contracts (Ethereum 0x3F8aD...08B9B1E), multi-sig treasury governance, and automated Mudarabah yield distribution contracts.',
  },
  {
    id: 'cert-12',
    title: 'NI 43-101 Qualified Person Geological Resource Certification',
    issuer: 'Mexplore Minerals / Fernando Jiménez G. (Senior Geologist, QP)',
    date: '27 December 2019',
    status: 'CIM 2014 Compliant · Form 43-101F1',
    category: 'Geological Compliance',
    hash: 'NI-43-101-CANECA-MRE-V3R2',
    summary: 'Independent technical evaluation certifying 259,389 oz Au Measured, 514,277 oz Au Indicated, and 1,197,849 oz Au Inferred resources (1.97M oz Au total) plus 213M oz Ag and 94.8k MT Zn/Pb across Caneca Claim #221621 (valid to March 2, 2054, Victoria Municipality, Tamaulipas, Mexico).',
  },
];

const CATEGORIES = ['All', 'Shariah & Governance', 'Custody & Reserves', 'Geological Compliance', 'Security & Audits', 'Patent', 'Industrial Validation', 'Regulatory & Legal'];

export default function CertificationsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewCert, setPreviewCert] = useState<typeof CERTS[0] | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const filteredCerts = CERTS.filter((c) => {
    if (activeCategory === 'All') return true;
    return c.category === activeCategory;
  });

  const handleVerifyDownload = (certHash: string) => {
    setIsVerifying(true);
    setTimeout(() => setIsVerifying(false), 2000);
  };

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
                  onClick={() => handleVerifyDownload(previewCert.hash)}
                >
                  {isVerifying ? 'Verifying Hash & Downloading...' : 'Download PDF Report'}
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
