'use client';

import Link from 'next/link';
import styles from './NewsTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { ANNOUNCEMENTS } from '@/lib/data/siteTruth';

const NEWS = [...ANNOUNCEMENTS]
  .sort((a, b) => b.isoDate.localeCompare(a.isoDate))
  .slice(0, 3);

export default function NewsTeaser() {
  return (
    <section className={`section ${styles.section}`} id="news" aria-labelledby="news-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <div>
              <p className="section-label">COMPANY ANNOUNCEMENTS</p>
              <h2 id="news-heading">
                Latest <span className="text-gold">Updates</span>
              </h2>
            </div>
            <Link href="/news" className="btn btn-outline">
              All Announcements →
            </Link>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {NEWS.map((article, i) => (
            <ScrollReveal key={article.id} delay={i * 90} direction="up">
              <Link href={`/news?article=${article.id}`} className={styles.cardLink} aria-label={article.headline}>
                <SpotlightCard className={styles.card} spotlightColor="rgba(200, 151, 58, 0.2)">
                  <div className={styles.cardTop}>
                    <span className="badge badge-gold">{article.tag}</span>
                    <span className={styles.date}>{article.displayDate}</span>
                  </div>

                  <h3 className={styles.headline}>{article.headline}</h3>
                  <p className={styles.excerpt}>{article.excerpt}</p>

                  <div className={styles.footer}>
                    <span className={styles.readTime}>{article.sourceLabel} · {article.readTime}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      Read Full Post →
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
