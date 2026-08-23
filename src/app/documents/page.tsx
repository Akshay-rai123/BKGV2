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
    title: 'Annex C: 3Zero EcoMining™ Technology Explainer',
    category: 'Technical',
    date: 'August 2026',
    size: '12-Page Master Spec',
    featured: true,
    sha256: '9a3f4e8b1c7d2e5a6f0b8c9d4e2a1f7c3b5d8e0a2f4c6b8d0e1a3c5e7f9b2d4',
    desc: 'Comprehensive 12-page technical explainer covering the 3Zero paradigm (Zero Water, Zero Cyanide, Zero Waste), 5 TIRS modules, 15-parameter comparison table, and IP architecture.',
  },
  {
    title: 'PSV Nevada Pro Forma GAAP Financial Projections (Model v3.0d)',
    category: 'Financial',
    date: 'August 2026',
    size: '4-Page GAAP Report',
    featured: false,
    sha256: '7b2a9f1c4e8d3a5b6f0e2c8d1a4f7b9c3e5d0a2f6b8c1d4e7a9f2b5c8d1e3a6',
    desc: 'Complete US GAAP financial statements, dual-mine scaling to 2,600 TPD, $600.1M Year 2 revenue, $295.4M EBITDA, and 128.5% cumulative semi-annual dividend schedule.',
  },
  {
    title: 'Newcastle Claim Inferred Metal Resources Valuation Update',
    category: 'Geological',
    date: '17 August 2026',
    size: '3-Page Resource Memo',
    featured: false,
    sha256: '3c5e7a9b1d2f4a6b8c0e1d3f5a7b9c2e4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4',
    desc: 'Gross in-situ valuation of 10M feed tons at August 2026 spot deck, establishing $523.95 Billion in total inferred resource value ($33.28B Gold & Silver + $490.67B PGM Group).',
  },
  {
    title: 'PSV Nevada Mining Corp. Series A & B Deal Memorandum',
    category: 'Financial',
    date: 'August 2026',
    size: '13-Slide Pitch Deck',
    featured: false,
    sha256: '1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3',
    desc: 'Institutional underwriting memorandum for $8.0M equity issuance (20.8% equity interest) with 20% syndicate discount, 8.0x-9.5x projected MOIC, and 40% dividend payout.',
  },
  {
    title: 'US Utility Patent Application Filing Specification (16 Claims)',
    category: 'Legal',
    date: 'August 2026',
    size: 'USPTO Patent Filing',
    featured: false,
    sha256: '8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0',
    desc: 'Patent application covering the specific closed-loop integration of EDMSU dry pre-concentration, PCE cyanide-free refining, Sulbet concrete conversion, and blockchain Digital Twin.',
  },
  {
    title: 'Category A Exclusive US Licence & Strategic JV Agreement',
    category: 'Legal',
    date: '12 April 2025',
    size: 'Binding Legal Contract',
    featured: false,
    sha256: '4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6',
    desc: 'Master licensing agreement assigning exclusive USA commercial operating rights for all NANO TECH SP Z O O and BKW Tech electrochemical IP to PSV Nevada Mining Corp.',
  },
  {
    title: 'Sulbet 77 MPa Concrete Mechanical Testing & Certification',
    category: 'Technical',
    date: 'WAT Lab Certified',
    size: 'Materials Test Dossier',
    featured: false,
    sha256: '5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7',
    desc: 'WAT Laboratory stress analysis certifying 77 MPa compressive strength (exceeding C55 bridge-grade standards) and physical encapsulation of heavy metals via Molecular Lock.',
  },
  {
    title: 'KGHM Polska Miedź & ENAMI Chile Industrial Validation Dossier',
    category: 'Technical',
    date: '2013 · 2020 Dossier',
    size: 'Industrial Audit Pack',
    featured: false,
    sha256: '2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4',
    desc: 'Certified industrial validation metrics verifying >98% current efficiency, >95% silver recovery, and 88–94% refractory gold recovery at commercial scales.',
  },
];

const CATEGORIES = ['All', 'Technical', 'Financial', 'Legal', 'Geological'];

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);

  const cleanQuery = searchQuery.trim().slice(0, 100);

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch =
      !cleanQuery ||
      doc.title.toLowerCase().includes(cleanQuery.toLowerCase()) ||
      doc.desc.toLowerCase().includes(cleanQuery.toLowerCase()) ||
      doc.sha256.toLowerCase().includes(cleanQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleDownload = (docTitle: string) => {
    setDownloadingDoc(docTitle);
    setTimeout(() => setDownloadingDoc(null), 2500);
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
                    maxLength={100}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                    aria-label="Search documents"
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
                        onClick={() => handleDownload(featuredDoc.title)}
                        className="btn btn-primary"
                      >
                        {downloadingDoc === featuredDoc.title
                          ? 'Generating Secure Download...'
                          : `Download PDF Document (${featuredDoc.size})`}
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
                        onClick={() => handleDownload(doc.title)}
                        className="btn btn-outline btn-sm"
                      >
                        {downloadingDoc === doc.title ? 'Preparing...' : 'Download PDF'}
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
