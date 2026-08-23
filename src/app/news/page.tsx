'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const ARTICLES = [
  {
    id: 1,
    tag: 'Institutional',
    date: 'August 2026',
    headline: 'BKG Releases Institutional Whitepaper v2.1 — Sovereign Gold Standard',
    excerpt: 'Official 18-page master whitepaper outlines weight-denominated gold token architecture (0.0197g / BKG), 4.0B supply cap, dual-custody under FINMA & SC Malaysia, and USPTO/IPOS patent filings.',
    readTime: '4 min read',
    featured: true,
    fullContent: 'SINGAPORE — Bober Khan Wealth Holdings Pte. Ltd. (UEN 202430326M) has officially published BKG Institutional Whitepaper v2.1: "Solving Financial Liquidity Problems Interest-Free, Locally — A Patent-Grade RWA Infrastructure for Tokenized Mining Finance". The whitepaper establishes the foundational architecture for the 4.0B BKG fixed supply, 0.0197g pure gold entitlement per token, verified Ethereum smart contract (0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E), MRHB Shariah Governance Board certification, and dual-custody framework with Taurus Group (FINMA, Switzerland) and Gambit Custody (SC Malaysia).',
  },
  {
    id: 2,
    tag: 'Patent & IP',
    date: 'August 2026',
    headline: 'USPTO & IPOS Utility Patent Applications Filed (20 Novel Claims)',
    excerpt: 'Comprehensive 20-claim patent filing protects 3Zero EcoMining™ closed-loop systems, non-cyanide PCE refining, Sulbet 77 MPa concrete, and on-chain Mudarabah margin call automation.',
    readTime: '3 min read',
    featured: false,
    fullContent: 'SINGAPORE & NEVADA — Bober Khan Wealth Holdings and BKW Tech have finalized concurrent patent filings across the United States Patent and Trademark Office (USPTO) and the Intellectual Property Office of Singapore (IPOS). The application details 20 specific claims covering physical extraction telemetry, real-time aggregate coverage ratio calculation, and Shariah-compliant digital Sukuk participation protocols.',
  },
  {
    id: 3,
    tag: 'Mining Operations',
    date: 'August 2026',
    headline: 'PSV Nevada Scales to 2,600 TPD Full Design Capacity Across Dual-Mine Sites',
    excerpt: 'Dual-mine production strategy in Nevada bridges initial high-grade cash flow from Month 3 to $295.4M Year 2 EBITDA at full 2,600 TPD design capacity.',
    readTime: '4 min read',
    featured: false,
    fullContent: 'CARSON CITY, NEVADA — PSV Nevada Mining Corp. has released its Pro Forma GAAP Operational Scaling Model v3.0d. Operations commence with the surface-accessible Vander Mine (9.0 g/t Au, 6.0 oz/t Ag) providing immediate cash flow by Month 3, followed by the underground Lincoln 1 Mine (5.0 g/t Au, 7.0 oz/t Ag) scaling combined throughput from 100 TPD to 2,600 TPD by Year 2.',
  },
  {
    id: 4,
    tag: 'Financial Modeling',
    date: 'August 17, 2026',
    headline: 'Newcastle Claim In-Situ Metal Resource Revalued at $523.95 Billion',
    excerpt: 'Updated valuation across 10,000,000 feed tons reflects commodities super-cycle pricing, with gold at $4,400/oz, silver at $66/oz, and iridium at $7,900/oz.',
    readTime: '3 min read',
    featured: false,
    fullContent: 'SINGAPORE — An updated resource valuation memorandum prepared for Bober Khan Wealth Holdings Pte. Ltd. benchmarks the Inferred Metal Resources at the Newcastle Claim at $523.95 Billion in gross in-situ value. The asset base includes $33.28 Billion in precious metals (Gold & Silver) and $490.67 Billion in Platinum Group Metals, led by 31.32M oz of recoverable Iridium.',
  },
  {
    id: 5,
    tag: 'Corporate & JV',
    date: 'April 12, 2025',
    headline: 'Category A Exclusive US Licence Executed with BKW Tech Pte Ltd',
    excerpt: 'Strategic JV Framework Agreement secures exclusive US operating rights for NANO TECH SP Z O O electrochemical IP across Nevada mining concessions.',
    readTime: '2 min read',
    featured: false,
    fullContent: 'SINGAPORE — BKW Tech Pte Ltd, the technology division of Bober Khan Wealth Holdings, has finalized a Category A Exclusive Licensing Agreement for the United States with PSV Nevada Mining Corp. BKW Tech holds 30,000,000 equity shares (25%) in PSV Nevada as consideration for the exclusive technology contribution.',
  },
  {
    id: 6,
    tag: 'Patent & IP',
    date: 'July 2026',
    headline: 'WAT Testing Institute Certifies Sulbet Polymer Concrete at 77 MPa',
    excerpt: 'Laboratory mechanical stress analysis verifies Molecular Lock physical immobilization of 100% mining tailings into certified bridge-grade construction materials.',
    readTime: '3 min read',
    featured: false,
    fullContent: 'WARSAW, POLAND — The WAT Testing Institute has published comprehensive stress analysis certifying that Sulbet polymer concrete achieves 77 MPa compressive strength, substantially exceeding standard C55 bridge-grade concrete requirements, with complete curing achieved within 1 to 2 hours with zero water intake.',
  },
  {
    id: 7,
    tag: 'Financial Modeling',
    date: 'August 2026',
    headline: 'Board Adopts 40% After-Tax Semi-Annual Cash Dividend Policy',
    excerpt: 'Pro-forma projections forecast 128.5% cumulative cash yield returned on $8.0M Series A & B investment within 24 months of commercial operations.',
    readTime: '2 min read',
    featured: false,
    fullContent: 'NEVADA, USA — The Board of Directors of PSV Nevada Mining Corp. has adopted a binding semi-annual dividend mandate distributing 40% of cumulative after-tax earnings to shareholders. Cumulative distributions to Series 1 & 2 investors are projected to reach $10.3M across 24 operating months.',
  },
  {
    id: 8,
    tag: 'Geological & MRE',
    date: 'Technical Archive',
    headline: 'NI 43-101 Technical Report Audits 1.97M oz Au & 213M oz Ag at Caneca Concession',
    excerpt: 'Independent Qualified Person study by Mexplore Minerals validates massive epigenetic gold-silver system and MVT lead-zinc deposit in Tamaulipas, Mexico.',
    readTime: '4 min read',
    featured: false,
    fullContent: 'VICTORIA, MEXICO — Mexplore Minerals and Senior Geologist Fernando Jiménez G. (QP) completed the comprehensive NI 43-101 Technical Report (MRE V3-r2) for the 60-hectare Caneca Concession (Title #221621, valid to 2054). The report incorporates 1,556.2m diamond core drilling (holes CN-01 to CN-09), TEM geophysics, and LMG LAB fire assay/XRF analytics, defining 259,389 oz Au Measured, 514,277 oz Au Indicated, and 1,197,849 oz Au Inferred resources (~1.97M oz Au total) alongside 213M oz Ag, 94.8k MT Zn, and high-value Indium/Strontium mineralized dispersion halos.',
  },
];

const CATEGORIES = ['All', 'Patent & IP', 'Mining Operations', 'Financial Modeling', 'Corporate & JV', 'Geological & MRE'];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<typeof ARTICLES[0] | null>(null);

  const filteredArticles = ARTICLES.filter((a) => {
    if (activeCategory === 'All') return true;
    return a.tag === activeCategory;
  });

  const featured = filteredArticles.find((a) => a.featured) || filteredArticles[0];
  const regular = filteredArticles.filter((a) => a.id !== featured?.id);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// PRESS & INTELLIGENCE</p>
              <h1>Latest <span className="text-gold">Announcements</span></h1>
              <p className={styles.headerSub}>
                Official corporate communications, quarterly geological assay reports, exchange listings,
                and regulatory milestones.
              </p>

              {/* Filter Tabs */}
              <div className={styles.filters} role="tablist" aria-label="Filter news articles">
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

        <section className="section">
          <div className="container">
            {/* ── Featured Headline ── */}
            {featured && (
              <ScrollReveal scale>
                <SpotlightCard
                  className={styles.featuredCard}
                  spotlightColor="rgba(232, 184, 75, 0.22)"
                  onClick={() => setActiveArticle(featured)}
                >
                  <div className={styles.featuredBadgeRow}>
                    <span className="badge badge-gold">{featured.tag}</span>
                    <span className={styles.featuredDate}>{featured.date}</span>
                    <span className={styles.featuredReadTime}>{featured.readTime}</span>
                  </div>

                  <h2 className={styles.featuredTitle}>{featured.headline}</h2>
                  <p className={styles.featuredExcerpt}>{featured.excerpt}</p>

                  <div className={styles.featuredAction}>
                    <span className="btn btn-primary btn-sm">Read Full Statement →</span>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            )}

            {/* ── Articles Grid ── */}
            <div className={styles.grid}>
              {regular.map((article, idx) => (
                <ScrollReveal key={article.id} delay={idx * 80} direction="up">
                  <SpotlightCard
                    className={styles.articleCard}
                    spotlightColor="rgba(200, 151, 58, 0.18)"
                    onClick={() => setActiveArticle(article)}
                  >
                    <div className={styles.cardTop}>
                      <span className="badge badge-gold">{article.tag}</span>
                      <span className={styles.date}>{article.date}</span>
                    </div>

                    <h3 className={styles.headline}>{article.headline}</h3>
                    <p className={styles.excerpt}>{article.excerpt}</p>

                    <div className={styles.footer}>
                      <span className={styles.readTime}>{article.readTime}</span>
                      <span className={styles.arrow}>Read Article →</span>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Article Reading Modal ── */}
        {activeArticle && (
          <div className={styles.modalOverlay} onClick={() => setActiveArticle(null)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <span className="badge badge-gold">{activeArticle.tag}</span>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setActiveArticle(null)}
                >
                  ✕
                </button>
              </div>

              <h2 className={styles.modalTitle}>{activeArticle.headline}</h2>
              <div className={styles.modalMeta}>
                <span>{activeArticle.date}</span> · <span>{activeArticle.readTime}</span>
              </div>

              <div className={styles.modalBody}>
                <p>{activeArticle.fullContent}</p>
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveArticle(null)}
                >
                  Close Article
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
