'use client';

import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const TEAM = [
  {
    name: 'Bober Khan',
    role: 'Founder & Group Chairman, BKWH',
    bio: 'Group Chairman of Bober Khan Wealth Holdings Pte. Ltd. Architect of the 3Zero EcoMining platform, global licensing pipeline, and assignee of the Osman Digital Twin Patent (WO2015/142160).',
    initials: 'BK',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Michał Gieroń',
    role: 'Chief Inventor & Technology Licensor',
    bio: 'Pioneer in Potential-Controlled Electrolysis (PCE) and advanced metallurgical electrochemistry. Founder of NANO TECH SP Z O O and PCE Brain Trust (Poland).',
    initials: 'MG',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'BKW Tech Engineering Team',
    role: 'Technology & Metallurgy Division',
    bio: 'Advanced engineering division responsible for modular EDMSU dry separation units, PCE containerized refineries, and Sulbet R12 recycling plants.',
    initials: 'BT',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'PSV Nevada Leadership',
    role: 'Nevada Project Operator',
    bio: 'Executive operational leadership managing the Vander and Lincoln 1 mine ramp from 100 TPD to 2,600 TPD design throughput under US GAAP rigor.',
    initials: 'PN',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'PCE Brain Trust',
    role: 'Electrochemical Research Collective',
    bio: 'Consortium of Polish metallurgical scientists refining trade-secret waveform algorithms and non-cyanide thiourea/glycine electrolyte formulations.',
    initials: 'PB',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Corporate & IP Counsel',
    role: 'Intellectual Property & Securities',
    bio: 'Structuring the 5-layer IP defensive moat, US utility patent filings, Category A exclusive licensing, and Delaware corporate governance.',
    initials: 'IP',
    linkedin: 'https://linkedin.com',
  },
];

const ADVISORS = [
  { name: 'NANO TECH SP Z O O', role: 'Global Patent Holder', expertise: 'PCE Electrochemical Patents', initials: 'NT', org: 'Poland' },
  { name: 'WAT Testing Institute', role: 'Structural Materials Lab', expertise: '77 MPa Sulbet Concrete Certification', initials: 'WT', org: 'Warsaw, Poland' },
  { name: 'Industrial Validation Board', role: 'Hydrometallurgy Advisory', expertise: 'KGHM & ENAMI Validation Benchmarks', initials: 'IV', org: 'Europe & Latin America' },
  { name: 'Delaware Chancery Legal', role: 'Corporate Governance', expertise: 'QSBS & C-Corp Fiduciary Rigor', initials: 'DC', org: 'Delaware, USA' },
];

const PARTNERS = [
  { name: 'PSV Nevada Mining Corp.', role: 'Category A Exclusive US Operator', badge: 'Operating Partner' },
  { name: 'Primebank (Iowa)', role: 'FDIC Tier-1 US Institutional Banking', badge: 'Banking Partner' },
  { name: 'NANO TECH SP Z O O', role: 'Exclusive Technology Licensor', badge: 'IP Licensor' },
  { name: 'KGHM Polska Miedź', role: 'Industrial PCE Verification (2013)', badge: 'Validation Partner' },
  { name: 'ENAMI Chile', role: 'Polymetallic Extraction Verification (2020)', badge: 'Validation Partner' },
  { name: 'Bureau Veritas & SGS', role: 'Quarterly Assay & Reserve Audits', badge: 'Assay Partner' },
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
