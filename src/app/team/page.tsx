'use client';

import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TEAM = [
  {
    name: 'Alexander Reid',
    role: 'Chief Executive Officer',
    bio: '20+ years in natural resource investment and mining operations across Ghana, Kazakhstan, and Peru. Former Managing Director at a global commodity investment fund.',
    initials: 'AR',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Dr. Nadia Okonkwo',
    role: 'Chief Financial Officer',
    bio: 'Former institutional fund manager with $2B+ AUM across commodities and emerging markets. PhD in Financial Economics from London School of Economics.',
    initials: 'NO',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'James Thornton',
    role: 'Chief Technology Officer',
    bio: 'Veteran blockchain architect with prior protocol builds at institutional custody platforms and Ethereum core consensus initiatives.',
    initials: 'JT',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Sofia Méndez',
    role: 'Head of Regulatory Compliance',
    bio: 'Regulatory specialist with extensive experience across European DASP frameworks and institutional compliance at Tier-1 European investment banks.',
    initials: 'SM',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'David Osei',
    role: 'Head of Mining Operations',
    bio: 'Geologist with 18 years in West African gold exploration and commercial extraction. Managed operations yielding 200,000+ ounces of gold annually.',
    initials: 'DO',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Chen Wei',
    role: 'Head of Institutional Relations',
    bio: 'Former relationship director at HSBC Global Markets, specializing in sovereign wealth allocations and cross-border digital asset structures.',
    initials: 'CW',
    linkedin: 'https://linkedin.com',
  },
];

const ADVISORS = [
  { name: 'Prof. Marcus Chen', role: 'Economic Advisor', expertise: 'Commodity Asset Pricing', initials: 'MC', org: 'Global Macro Institute' },
  { name: 'Sarah al-Rashid', role: 'Legal & Regulatory Advisor', expertise: 'Sovereign Digital Asset Frameworks', initials: 'SR', org: 'Middle East Fintech Council' },
  { name: 'Robert Navarro', role: 'Technology Advisor', expertise: 'Smart Contract Formal Verification', initials: 'RN', org: 'Consensus Security Labs' },
  { name: 'Dr. Amara Diallo', role: 'Geological Advisor', expertise: 'West African Craton Geology', initials: 'AD', org: 'Pan-African Mining Council' },
];

const PARTNERS = [
  { name: 'Bureau Veritas', role: 'Independent Assay & Physical Audits', badge: 'Assay Partner' },
  { name: 'SGS Group', role: 'Quarterly Reserve Verification', badge: 'Inspection Partner' },
  { name: 'Chainlink', role: 'Decentralized Proof-of-Reserve Oracle', badge: 'Oracle Provider' },
  { name: 'CertiK', role: 'Smart Contract Formal Verification', badge: 'Security Partner' },
  { name: 'Fireblocks', role: 'Institutional Multi-Sig Digital Custody', badge: 'Custody Partner' },
  { name: 'CoinGecko', role: 'Market Index & Real-Time Aggregation', badge: 'Analytics Partner' },
];

export default function TeamPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// LEADERSHIP & GOVERNANCE</p>
              <h1>The Team Behind <span className="text-gold">BKG</span></h1>
              <p className={styles.headerSub}>
                A multidisciplinary executive team uniting physical mining pedigree, global commodity finance,
                cryptographic protocol engineering, and institutional compliance.
              </p>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Core Executive Team ── */}
        <section className="section" aria-labelledby="core-team-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="core-team-heading" className={styles.sectionTitle}>Executive Leadership</h2>
            </ScrollReveal>

            <div className={styles.teamGrid}>
              {TEAM.map((member, i) => (
                <ScrollReveal key={member.name} delay={i * 80} direction="up">
                  <SpotlightCard className={styles.memberCard} spotlightColor="rgba(200, 151, 58, 0.2)">
                    <div className={styles.memberTop}>
                      <div className={styles.avatarCrest}>
                        <span>{member.initials}</span>
                      </div>
                      <a
                        href={member.linkedin}
                        className={styles.linkedinBtn}
                        aria-label={`${member.name} on LinkedIn`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn ↗
                      </a>
                    </div>

                    <h3 className={styles.memberName}>{member.name}</h3>
                    <p className={styles.memberRole}>{member.role}</p>
                    <p className={styles.memberBio}>{member.bio}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Advisory Board ── */}
        <section className={`section ${styles.advisorSection}`} aria-labelledby="advisors-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="advisors-heading" className={styles.sectionTitle}>Advisory Board</h2>
              <div className={styles.advisorGrid}>
                {ADVISORS.map((a, i) => (
                  <ScrollReveal key={a.name} delay={i * 80} direction="up">
                    <SpotlightCard className={styles.advisorCard} spotlightColor="rgba(232, 184, 75, 0.15)">
                      <div className={styles.advisorAvatar}>{a.initials}</div>
                      <div>
                        <h3 className={styles.advisorName}>{a.name}</h3>
                        <p className={styles.advisorRole}>{a.role}</p>
                        <p className={styles.advisorOrg}>{a.org}</p>
                        <span className="badge badge-gold" style={{ marginTop: '8px' }}>
                          {a.expertise}
                        </span>
                      </div>
                    </SpotlightCard>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Institutional Partners & Ecosystem ── */}
        <section className={`section ${styles.partnerSection}`} aria-labelledby="partners-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="partners-heading" className={styles.sectionTitle} style={{ textAlign: 'center' }}>
                Institutional Ecosystem & Infrastructure Partners
              </h2>
              <div className={styles.partnerGrid}>
                {PARTNERS.map((p, i) => (
                  <ScrollReveal key={p.name} delay={i * 60} direction="up">
                    <SpotlightCard className={styles.partnerCard} spotlightColor="rgba(200, 151, 58, 0.15)">
                      <span className="badge badge-gold">{p.badge}</span>
                      <h3 className={styles.partnerName}>{p.name}</h3>
                      <p className={styles.partnerRole}>{p.role}</p>
                    </SpotlightCard>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
