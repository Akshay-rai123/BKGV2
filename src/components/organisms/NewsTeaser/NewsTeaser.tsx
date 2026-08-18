'use client';

import Link from 'next/link';
import styles from './NewsTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const NEWS = [
  {
    tag: 'Press Release',
    date: 'August 12, 2025',
    headline: 'BKG Secures Third Gold Mining Concession in West Africa',
    excerpt: 'The new concession adds an estimated 4,200 kg of accessible gold reserves to the BKG portfolio, expanding BKGT backing capacity by 33%.',
    readTime: '3 min read',
  },
  {
    tag: 'Partnership',
    date: 'July 28, 2025',
    headline: 'Chainlink Integration Brings Decentralized Gold Price Oracle to BKGT',
    excerpt: 'BKG has integrated Chainlink price feeds to provide tamper-proof, real-time gold valuations directly on the blockchain.',
    readTime: '2 min read',
  },
  {
    tag: 'Regulatory',
    date: 'July 5, 2025',
    headline: 'BKG Receives Digital Asset Service Provider Authorization',
    excerpt: 'Following an extensive compliance review, BKG has been granted DASP authorization, enabling compliant institutional operations across Europe.',
    readTime: '4 min read',
  },
];

export default function NewsTeaser() {
  return (
    <section className={`section ${styles.section}`} id="news" aria-labelledby="news-heading">
      <div className="container">
        <ScrollReveal>
          <div className={styles.header}>
            <div>
              <p className="section-label">// 05 · PRESS & INTELLIGENCE</p>
              <h2 id="news-heading">
                Latest <span className="text-gold">Announcements</span>
              </h2>
            </div>
            <Link href="/news" className="btn btn-outline">
              View All Press Releases →
            </Link>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {NEWS.map((article, i) => (
            <ScrollReveal key={article.headline} delay={i * 120} direction="up">
              <Link href="/news" className={styles.cardLink} aria-label={article.headline}>
                <SpotlightCard className={styles.card} spotlightColor="rgba(200, 151, 58, 0.2)">
                  <div className={styles.cardTop}>
                    <span className="badge badge-gold">{article.tag}</span>
                    <span className={styles.date}>{article.date}</span>
                  </div>

                  <h3 className={styles.headline}>{article.headline}</h3>
                  <p className={styles.excerpt}>{article.excerpt}</p>

                  <div className={styles.footer}>
                    <span className={styles.readTime}>{article.readTime}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      Read Article →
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
