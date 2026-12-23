'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { ANNOUNCEMENTS, type AnnouncementItem } from '@/lib/data/siteTruth';

const SORTED_ANNOUNCEMENTS = [...ANNOUNCEMENTS].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
const CATEGORIES = ['All', ...Array.from(new Set(SORTED_ANNOUNCEMENTS.map((a) => a.tag)))];

function NewsContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<AnnouncementItem | null>(null);

  useEffect(() => {
    const idParam = searchParams.get('article');
    if (idParam) {
      const found = SORTED_ANNOUNCEMENTS.find((a) => String(a.id) === idParam);
      if (found) setActiveArticle(found);
    }
  }, [searchParams]);

  const filtered = SORTED_ANNOUNCEMENTS.filter((a) => activeCategory === 'All' || a.tag === activeCategory);
  const featured = filtered[0];
  const regular = filtered.slice(1);

  return (
    <main id="main-content" className={styles.main}>
      <header className={styles.pageHeader}>
        <div className="container">
          <ScrollReveal>
            <p className="section-label">COMPANY ANNOUNCEMENTS · CHRONOLOGICAL</p>
            <h1>Project <span className="text-gold">Updates</span></h1>
            <p className={styles.headerSub}>
              All entries below are self-published company announcements sorted newest-first. Third-party press coverage will be added only when published externally.
            </p>

            <div className={styles.filters} role="tablist" aria-label="Filter announcements">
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
          {featured && (
            <ScrollReveal>
              <SpotlightCard
                className={styles.featuredCard}
                spotlightColor="rgba(232, 184, 75, 0.2)"
                onClick={() => setActiveArticle(featured)}
              >
                <div className={styles.featuredBadgeRow}>
                  <span className="badge badge-gold">{featured.tag}</span>
                  <span className={styles.featuredDate}>{featured.displayDate}</span>
                  <span className={styles.featuredReadTime}>{featured.sourceLabel} · {featured.readTime}</span>
                </div>

                <h2 className={styles.featuredTitle}>{featured.headline}</h2>
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>

                <div className={styles.featuredAction}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveArticle(featured);
                    }}
                  >
                    Read Full Statement →
                  </button>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          )}

          <div className={styles.grid}>
            {regular.map((article, idx) => (
              <ScrollReveal key={article.id} delay={idx * 50} direction="up">
                <SpotlightCard
                  className={styles.articleCard}
                  spotlightColor="rgba(200, 151, 58, 0.16)"
                  onClick={() => setActiveArticle(article)}
                >
                  <div className={styles.cardTop}>
                    <span className="badge badge-gold">{article.tag}</span>
                    <span className={styles.date}>{article.displayDate}</span>
                  </div>

                  <h3 className={styles.headline}>{article.headline}</h3>
                  <p className={styles.excerpt}>{article.excerpt}</p>

                  <div className={styles.footer}>
                    <span className={styles.readTime}>{article.sourceLabel} · {article.readTime}</span>
                    <button
                      type="button"
                      className={styles.arrow}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveArticle(article);
                      }}
                    >
                      Read Full Post →
                    </button>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <div className={styles.modalOverlay} onClick={() => setActiveArticle(null)} role="dialog" aria-modal="true">
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <span className="badge badge-gold">{activeArticle.sourceLabel} · {activeArticle.tag}</span>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
              >
                ✕
              </button>
            </div>

            <h2 className={styles.modalTitle}>{activeArticle.headline}</h2>
            <div className={styles.modalMeta}>
              <span>{activeArticle.displayDate}</span> · <span>{activeArticle.readTime}</span>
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
                Close Statement
              </button>
            </div>
          </div>
        </div>
      )}

      <ClosingCTA />
    </main>
  );
}

export default function NewsPage() {
  return (
    <>
      <Nav />
      <Suspense fallback={<main id="main-content" className={styles.main} />}>
        <NewsContent />
      </Suspense>
      <Footer />
    </>
  );
}
