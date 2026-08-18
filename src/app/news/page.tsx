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
    tag: 'Press Release',
    date: 'August 12, 2025',
    headline: 'BKG Secures Third Gold Mining Concession in West Africa',
    excerpt: 'The newly secured concession in the Tarkwa Basin adds an estimated 4,200 kg of accessible high-grade gold reserves to the BKG portfolio, expanding token backing capacity by over 33%.',
    readTime: '3 min read',
    featured: true,
    fullContent: 'ACCRA, GHANA — BKG Platform Ltd. has finalized concession acquisition agreements for the Tarkwa Basin site in Western Ghana. Following extensive exploratory core drilling and geochemical assay verification by Bureau Veritas, the site is confirmed to host over 4,200 kg of recoverable gold. Commercial extraction operations will immediately commence to expand physical bullion reserve backing for the BKGT ecosystem.',
  },
  {
    id: 2,
    tag: 'Partnership',
    date: 'July 28, 2025',
    headline: 'Chainlink Integration Brings Decentralized Gold Price Oracle to BKGT',
    excerpt: 'BKG has integrated Chainlink decentralized price feeds to broadcast tamper-proof, real-time gold valuations directly to the Ethereum blockchain.',
    readTime: '2 min read',
    featured: false,
    fullContent: 'LONDON, UK — BKG has deployed Chainlink Proof-of-Reserve and XAU/USD price feeds to provide continuous, high-fidelity physical reserve tracking. The oracle connects independent warehouse auditing logs with smart contracts to ensure 100% on-chain backing transparency.',
  },
  {
    id: 3,
    tag: 'Regulatory',
    date: 'July 5, 2025',
    headline: 'BKG Receives Digital Asset Service Provider (DASP) Authorization',
    excerpt: 'Following a rigorous compliance review, BKG has been granted official DASP authorization, enabling compliant institutional operations across the European Union.',
    readTime: '4 min read',
    featured: false,
    fullContent: 'PARIS, FRANCE — The French Financial Markets Authority (AMF) has granted BKG Digital Asset Service Provider (DASP) status. This milestone enables institutional counterparties across Europe to hold and settle BKGT tokens with full regulatory compliance.',
  },
  {
    id: 4,
    tag: 'Market Update',
    date: 'June 18, 2025',
    headline: 'BKGT Listed on Global Exchanges, 48-Hour Volume Surpasses $2M',
    excerpt: 'The BKGT token has commenced trading on premier digital asset platforms, with initial institutional liquidity depth exceeding projections by 340%.',
    readTime: '2 min read',
    featured: false,
    fullContent: 'ZURICH, SWITZERLAND — Spot trading pairs for BKGT/USDT and BKGT/ETH went live with over $2.4M in audited 48-hour volume. Deep liquidity provisioned by market makers ensures zero-slippage redemption for tokenized gold bullion claims.',
  },
  {
    id: 5,
    tag: 'Press Release',
    date: 'June 1, 2025',
    headline: 'BKG Completes CertiK Smart Contract Audit with Zero Critical Findings',
    excerpt: 'BKG’s core ERC-20 smart contracts and buyback-and-burn mechanisms have passed a comprehensive security audit by blockchain security leader CertiK.',
    readTime: '3 min read',
    featured: false,
    fullContent: 'NEW YORK, USA — CertiK has completed formal verification and manual static analysis of the BKG smart contract suite. The final report confirms zero critical vulnerabilities, optimal gas efficiency, and multi-sig security conformance.',
  },
  {
    id: 6,
    tag: 'Partnership',
    date: 'May 15, 2025',
    headline: 'Fireblocks Institutional Custody Infrastructure Deployed',
    excerpt: 'BKG has partnered with Fireblocks to provide multi-party computation (MPC) and multi-sig custody architecture for all platform treasury operations.',
    readTime: '2 min read',
    featured: false,
    fullContent: 'TEL AVIV, ISRAEL — Fireblocks institutional custody infrastructure has been integrated across all BKG treasury wallets, ensuring enterprise-level security, SOC 2 compliance, and automated policy governance.',
  },
];

const CATEGORIES = ['All', 'Press Release', 'Partnership', 'Regulatory', 'Market Update'];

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
