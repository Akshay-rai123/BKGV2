'use client';

import Link from 'next/link';
import styles from './NewsTeaser.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const NEWS = [
  {
    tag: 'Patent Filing',
    date: 'August 2026',
    headline: 'US Utility Patent Application Filed for 3Zero EcoMining™ System',
    excerpt: 'Comprehensive 16-claim patent filed covering the integration of EDMSU dry magnetic separation, PCE cyanide-free refining, Sulbet concrete, and blockchain Digital Twin.',
    readTime: '3 min read',
  },
  {
    tag: 'Operations',
    date: 'August 2026',
    headline: 'PSV Nevada Scales to 2,600 TPD Across Vander & Lincoln 1 Mines',
    excerpt: 'Dual-mine production strategy in Nevada bridges initial high-grade cash flow from Month 3 to $295.4M Year 2 EBITDA at full design capacity.',
    readTime: '4 min read',
  },
  {
    tag: 'IP Licensing',
    date: 'April 2025',
    headline: 'Category A Exclusive US Licence Executed with BKW Tech Pte Ltd',
    excerpt: 'Strategic JV Framework Agreement secures exclusive US operating rights for NANO TECH SP Z O O electrochemical IP across Nevada mining operations.',
    readTime: '2 min read',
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
