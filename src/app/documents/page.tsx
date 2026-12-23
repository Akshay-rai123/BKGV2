'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { SITE, TOKEN, WHITEPAPER } from '@/lib/data/siteTruth';

interface VaultDoc {
  id: string;
  title: string;
  category: string;
  date: string;
  size: string;
  status: 'public' | 'on-request';
  featured?: boolean;
  downloadUrl?: string;
  downloadName?: string;
  desc: string;
}

/** Exact list of documents (counts match 1:1 with what is displayed — IA1). */
const DOCUMENTS: VaultDoc[] = [
  {
    id: 'wp-v21',
    title: WHITEPAPER.title,
    category: 'Institutional',
    date: WHITEPAPER.date,
    size: `${WHITEPAPER.pageCount} Pages · PDF Hosted Publicly`,
    status: 'public',
    featured: true,
    downloadUrl: WHITEPAPER.url,
    downloadName: WHITEPAPER.filename,
    desc: `${WHITEPAPER.note} Summarizes the 4.0B fixed cap, 0.0197g post-pour target, pre-production vs post-pour phases, and planned third-party custodians.`,
  },
  {
    id: 'ni-43101-caneca',
    title: 'Caneca Claim NI 43-101 Technical Report (Mexico — Separate Asset)',
    category: 'Geological',
    date: '27 Dec 2019',
    size: '94-Page Report · On Request',
    status: 'on-request',
    desc: 'Prepared by Mexplore Minerals (Fernando Jiménez G., QP) covering Claim #221621 in Tamaulipas, Mexico — NOT the PSV Nevada site in the United States. Available on request while public upload is prepared.',
  },
  {
    id: 'shariah-opinion',
    title: 'MRHB Shariah Governance Review & Opinion',
    category: 'Legal',
    date: '2026',
    size: 'Signed Opinion · Pending Upload',
    status: 'on-request',
    desc: 'Referenced Mudarabah profit-sharing and Digital Sukuk compliance review. Signed PDF is not yet hosted publicly here.',
  },
  {
    id: 'custody-summary',
    title: 'Taurus & Gambit Custody Agreement Summary',
    category: 'Legal',
    date: 'Pending Posting',
    size: 'Custody Summary · Pending Upload',
    status: 'on-request',
    desc: 'Planned custody documentation summarizing the role of Taurus Group (Switzerland) and Gambit Custody (Malaysia). Licenses apply to the custodians, not BKG.',
  },
  {
    id: 'nevada-model',
    title: 'PSV Nevada Staged Scaling Model (Internal)',
    category: 'Financial',
    date: 'August 2026',
    size: 'Illustrative Model · On Request',
    status: 'on-request',
    desc: 'Forward-looking internal financial model covering the staged 100 TPD pilot toward a 2,600 TPD design goal. Forward-looking projections are not guaranteed results.',
  },
  {
    id: 'newcastle-memo',
    title: 'Newcastle Claim Spot-Price Desk Memo (Inferred Only)',
    category: 'Geological',
    date: '17 Aug 2026',
    size: 'Internal Desk Memo · On Request',
    status: 'on-request',
    desc: 'Hypothetical gross in-situ valuation desk note. Does NOT represent proven or probable mineral reserves under SEC S-K 1300 or NI 43-101.',
  },
  {
    id: 'us-licence',
    title: 'Category A Exclusive US Technology Licence',
    category: 'Legal',
    date: '12 Apr 2025',
    size: 'Executed Contract · On Request',
    status: 'on-request',
    desc: 'Commercial licensing framework between NANO TECH SP Z O O, BKW Tech Pte Ltd, and PSV Nevada Mining Corp. Redacted summary available on request.',
  },
  {
    id: 'sulbet-kghm-enami',
    title: 'Sulbet (WAT), KGHM 2013 & ENAMI 2020 Test Summaries',
    category: 'Technical',
    date: '2013–2023 Archive',
    size: 'Test Pack · On Request',
    status: 'on-request',
    desc: 'Historical electrochemical extraction pilots and polymer-concrete compressive lab testing referenced in project documentation.',
  },
];

const CATEGORIES = ['All', 'Institutional', 'Geological', 'Legal', 'Financial', 'Technical'];

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const cleanQuery = searchQuery.trim().toLowerCase().slice(0, 100);

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch =
      !cleanQuery ||
      doc.title.toLowerCase().includes(cleanQuery) ||
      doc.desc.toLowerCase().includes(cleanQuery);
    return matchesCategory && matchesSearch;
  });

  const featuredDoc = DOCUMENTS.find((d) => d.featured);
  const publicCount = DOCUMENTS.filter((d) => d.status === 'public').length;

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">PUBLIC DOCUMENT VAULT · NO LOGIN REQUIRED</p>
              <h1>Document <span className="text-gold">Vault</span></h1>
              <p className={styles.headerSub}>
                Showing all <strong>{DOCUMENTS.length}</strong> cataloged records publicly — no sign-in gate. Right now, <strong>{publicCount} PDF</strong> is hosted
                for instant public download ({WHITEPAPER.pageCount}-page Whitepaper Executive Summary); the remaining {DOCUMENTS.length - publicCount} records are available on request while public uploads are prepared.
              </p>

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
                    placeholder="Search documents..."
                    value={searchQuery}
                    maxLength={100}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                    aria-label="Search documents"
                    inputMode="search"
                    enterKeyHint="search"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* Featured Public PDF */}
        {featuredDoc && activeCategory === 'All' && !cleanQuery && (
          <section className="section" style={{ paddingBottom: '0' }}>
            <div className="container">
              <SpotlightCard className={styles.featuredCard} spotlightColor="rgba(232, 184, 75, 0.2)">
                <div className={styles.featuredContent}>
                  <div className={styles.featuredBadgeRow}>
                    <span className="badge badge-success">Hosted Publicly</span>
                    <span className={styles.docDate}>{featuredDoc.date}</span>
                    <span className={styles.docSize}>{featuredDoc.size}</span>
                  </div>

                  <h2 className={styles.featuredTitle}>{featuredDoc.title}</h2>
                  <p className={styles.featuredDesc}>{featuredDoc.desc}</p>

                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {TOKEN.contractStatus}: {TOKEN.contractAddress}
                  </p>

                  <div className={styles.featuredActions}>
                    <a
                      href={featuredDoc.downloadUrl}
                      download={featuredDoc.downloadName}
                      className="btn btn-primary"
                    >
                      Download {WHITEPAPER.pageCount}-Page Summary PDF
                    </a>
                    <Link href="/certifications" className="btn btn-outline">
                      View Audit &amp; Proof Status →
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </section>
        )}

        {/* Full Public Registry (No Login Wall — IA1) */}
        <section className="section">
          <div className="container">
            <div className={styles.docList}>
              {filteredDocs.map((doc, idx) => (
                <ScrollReveal key={doc.id} delay={idx * 40} direction="up">
                  <SpotlightCard className={styles.docRow} spotlightColor="rgba(200, 151, 58, 0.14)">
                    <div className={styles.docIconBox} aria-hidden="true">
                      📄
                    </div>

                    <div className={styles.docInfo}>
                      <div className={styles.docTopRow}>
                        <span className={`badge ${doc.status === 'public' ? 'badge-success' : 'badge-gold'}`}>
                          {doc.status === 'public' ? 'Public PDF' : 'On Request'}
                        </span>
                        <span className={styles.docDate}>{doc.category} · {doc.date}</span>
                        <span className={styles.docSize}>{doc.size}</span>
                      </div>

                      <h3 className={styles.docTitle}>{doc.title}</h3>
                      <p className={styles.docDesc}>{doc.desc}</p>
                    </div>

                    <div className={styles.docActions}>
                      {doc.status === 'public' && doc.downloadUrl ? (
                        <a
                          href={doc.downloadUrl}
                          download={doc.downloadName}
                          className="btn btn-primary btn-sm"
                        >
                          Download PDF
                        </a>
                      ) : (
                        <a
                          href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent(`Vault Request: ${doc.title}`)}`}
                          className="btn btn-outline btn-sm"
                        >
                          Request File
                        </a>
                      )}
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
