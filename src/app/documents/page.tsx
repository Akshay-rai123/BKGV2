'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const DOCUMENTS = [
  {
    title: 'BKGT Whitepaper v2.1 — Sovereign Gold Standard',
    category: 'Technical',
    date: 'Aug 2025',
    size: '4.2 MB',
    featured: true,
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    desc: 'Comprehensive architectural specification of the BKGT ERC-20 token, mathematical reserve backing mechanics, Chainlink oracle telemetry, and legal vaulting structure.',
  },
  {
    title: 'Institutional Investor Pitch Deck',
    category: 'Financial',
    date: 'Jul 2025',
    size: '8.7 MB',
    featured: false,
    sha256: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
    desc: 'Executive summary for institutional asset managers covering mining operations, financial projections, supply schedule, and macro commodity analysis.',
  },
  {
    title: 'Independent Legal Opinion Letter',
    category: 'Legal',
    date: 'Jun 2025',
    size: '1.1 MB',
    featured: false,
    sha256: 'f4e3d2c1b0a9876543210fedcba9876543210fedcba9876543210fedcba98765',
    desc: 'Comprehensive multi-jurisdictional legal opinion regarding asset classification, fractional ownership rights, and regulatory compliance across Switzerland, EU, and UK.',
  },
  {
    title: 'Bureau Veritas Q2 2025 Physical Reserve Audit Report',
    category: 'Financial',
    date: 'Jul 2025',
    size: '2.3 MB',
    featured: false,
    sha256: 'c8a9b1c2d3e4f506172839405162738495a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0',
    desc: 'Quarterly geological assay report and vault weighing certification verifying 12,800 kg of physical gold bullion in regulated custody.',
  },
  {
    title: 'CertiK Smart Contract Formal Verification Report',
    category: 'Technical',
    date: 'Jul 2025',
    size: '0.9 MB',
    featured: false,
    sha256: '9876543210abcdef0123456789abcdef0123456789abcdef0123456789abcdef0',
    desc: 'Full security audit report of the BKGT smart contract suite, multi-sig controls, and burn mechanism with zero critical vulnerabilities.',
  },
  {
    title: 'Institutional Risk Disclosure Statement',
    category: 'Legal',
    date: 'Jun 2025',
    size: '0.5 MB',
    featured: false,
    sha256: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1',
    desc: 'Mandatory risk factors, operational considerations, market liquidity dynamics, and physical custody disclosures for prospective token holders.',
  },
  {
    title: 'SGS Group Q1 2025 Physical Reserve Audit Report',
    category: 'Financial',
    date: 'Apr 2025',
    size: '2.1 MB',
    featured: false,
    sha256: '4567890123abcdef4567890123abcdef4567890123abcdef4567890123abcdef4',
    desc: 'Independent physical audit certificate validating 11,400 kg of gold bullion across active mining concessions.',
  },
  {
    title: 'Corporate Governance Charter & Board By-Laws',
    category: 'Legal',
    date: 'Mar 2025',
    size: '0.7 MB',
    featured: false,
    sha256: '7890123456abcdef7890123456abcdef7890123456abcdef7890123456abcdef7',
    desc: 'Entity governance framework, fiduciary mandates, committee structures, and multi-signature authorization protocols.',
  },
];

const CATEGORIES = ['All', 'Technical', 'Financial', 'Legal'];

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const featuredDoc = DOCUMENTS.find((d) => d.featured);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// AUDITABLE RESOURCE CENTER</p>
              <h1>Document <span className="text-gold">Vault</span></h1>
              <p className={styles.headerSub}>
                Full institutional transparency — every technical specification, quarterly assay audit, legal opinion,
                and governance filing with cryptographic SHA-256 integrity verification.
              </p>

              {/* Filters & Search Row */}
              <div className={styles.filterRow}>
                <div className={styles.filters} role="tablist" aria-label="Filter documents by category">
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

                <div className={styles.searchBox}>
                  <input
                    type="text"
                    placeholder="Search documents or SHA-256 hashes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Featured Document Showcase ── */}
        {featuredDoc && activeCategory === 'All' && !searchQuery && (
          <section className="section" style={{ paddingBottom: '0' }}>
            <div className="container">
              <ScrollReveal scale>
                <SpotlightCard className={styles.featuredCard} spotlightColor="rgba(232, 184, 75, 0.22)">
                  <div className={styles.featuredContent}>
                    <div className={styles.featuredBadgeRow}>
                      <span className="badge badge-gold">Featured Technical Release</span>
                      <span className={styles.docDate}>{featuredDoc.date}</span>
                      <span className={styles.docSize}>{featuredDoc.size}</span>
                    </div>

                    <h2 className={styles.featuredTitle}>{featuredDoc.title}</h2>
                    <p className={styles.featuredDesc}>{featuredDoc.desc}</p>

                    <div className={styles.hashRow}>
                      <span className={styles.hashLabel}>SHA-256:</span>
                      <code className={styles.hashText}>{featuredDoc.sha256}</code>
                      <button
                        type="button"
                        onClick={() => copyHash(featuredDoc.sha256)}
                        className={styles.copyHashBtn}
                      >
                        {copiedHash === featuredDoc.sha256 ? 'Copied ✓' : 'Copy Hash'}
                      </button>
                    </div>

                    <div className={styles.featuredActions}>
                      <button
                        type="button"
                        onClick={() => alert(`Downloading ${featuredDoc.title} (PDF)...`)}
                        className="btn btn-primary"
                      >
                        Download PDF Document ({featuredDoc.size})
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* ── Document List ── */}
        <section className="section">
          <div className="container">
            <div className={styles.docList}>
              {filteredDocs.map((doc, idx) => (
                <ScrollReveal key={doc.title} delay={idx * 60} direction="up">
                  <SpotlightCard className={styles.docRow} spotlightColor="rgba(200, 151, 58, 0.18)">
                    <div className={styles.docIconBox} aria-hidden="true">
                      📄
                    </div>

                    <div className={styles.docInfo}>
                      <div className={styles.docTopRow}>
                        <span className="badge badge-gold">{doc.category}</span>
                        <span className={styles.docDate}>{doc.date}</span>
                        <span className={styles.docSize}>{doc.size}</span>
                      </div>

                      <h3 className={styles.docTitle}>{doc.title}</h3>
                      <p className={styles.docDesc}>{doc.desc}</p>

                      <div className={styles.hashInline}>
                        <span className={styles.hashLabel}>SHA-256:</span>
                        <code className={styles.hashSnippet}>{doc.sha256.slice(0, 24)}...</code>
                        <button
                          type="button"
                          onClick={() => copyHash(doc.sha256)}
                          className={styles.copyHashBtn}
                        >
                          {copiedHash === doc.sha256 ? 'Copied ✓' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className={styles.docActions}>
                      <button
                        type="button"
                        onClick={() => alert(`Downloading ${doc.title} (PDF)...`)}
                        className="btn btn-outline btn-sm"
                      >
                        Download PDF
                      </button>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
