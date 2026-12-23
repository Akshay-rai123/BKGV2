'use client';

import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { SITE } from '@/lib/data/siteTruth';

const INDIVIDUALS = [
  {
    name: 'Bober Khan',
    role: 'Founder & Group Chairman, Bober Khan Wealth Holdings Pte. Ltd.',
    bio: `Group Chairman of ${SITE.entityName} (Singapore UEN ${SITE.uen}) and reported assignee of the Digital Twin patent publication (WO2015/142160). Verified headshot, employment history, and LinkedIn profile are pending publication.`,
    initials: 'BK',
  },
  {
    name: 'Michał Gieroń',
    role: 'Chief Inventor & Technology Licensor',
    bio: 'Lead inventor behind the Potential-Controlled Electrolysis (PCE) process and founder of NANO TECH SP Z O O (Poland). Verified headshot, employment history, and LinkedIn profile are pending publication.',
    initials: 'MG',
  },
];

const OPERATING_ENTITIES = [
  {
    name: 'BKW Tech Pte Ltd',
    role: 'Technology & Engineering Division',
    org: 'Singapore',
    expertise: 'Dry separation (EDMSU), electrochemical extraction (PCE), and tailings-concrete deployment',
    initials: 'BT',
  },
  {
    name: 'PSV Nevada Mining Corp.',
    role: 'US Operating Partner',
    org: 'Nevada, USA',
    expertise: 'Permitting & staged pilot commissioning (100 TPD initial target)',
    initials: 'PN',
  },
  {
    name: 'NANO TECH SP Z O O',
    role: 'Technology Licensor',
    org: 'Poland',
    expertise: 'Electrochemical extraction patents & R&D',
    initials: 'NT',
  },
  {
    name: 'WAT Testing Institute',
    role: 'Independent Materials Lab (Cited)',
    org: 'Warsaw, Poland',
    expertise: '77 MPa Sulbet polymer concrete sample testing',
    initials: 'WT',
  },
];

const VALIDATION_REFERENCES = [
  { name: 'KGHM Polska Miedź', role: '2013 Industrial Extraction Test Reference', badge: 'Prior Test' },
  { name: 'ENAMI Chile', role: '2020 Polymetallic Pilot Test Reference', badge: 'Prior Test' },
  { name: 'Taurus Group (Switzerland)', role: 'Planned Regulated Third-Party Custodian', badge: 'Custody Provider' },
  { name: 'Gambit Custody (Malaysia)', role: 'Planned Regulated Third-Party Custodian', badge: 'Custody Provider' },
];

export default function TeamPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">PEOPLE &amp; PARTNERS</p>
              <h1>Who Is Behind <span className="text-gold">{SITE.brandName}</span></h1>
              <p className={styles.headerSub}>
                To avoid confusion, named individuals are listed separately from partner companies and testing organizations.
                Verified team photos, full biographies, and working LinkedIn profile links will be added here as they are confirmed.
              </p>
            </ScrollReveal>
          </div>
        </header>

        {/* Named Individuals */}
        <section className="section" aria-labelledby="individuals-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="individuals-heading" className={styles.sectionTitle}>Named Leadership (Individuals)</h2>
            </ScrollReveal>

            <div className={styles.teamGrid}>
              {INDIVIDUALS.map((member, i) => (
                <ScrollReveal key={member.name} delay={i * 70} direction="up">
                  <SpotlightCard className={styles.memberCard} spotlightColor="rgba(200, 151, 58, 0.18)">
                    <div className={styles.memberTop}>
                      <div className={styles.avatarCrest}>
                        <span>{member.initials}</span>
                      </div>
                      <span className="badge badge-gold">Photo &amp; profile pending</span>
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

        {/* Operating Entities & Labs */}
        <section className={`section ${styles.advisorSection}`} aria-labelledby="entities-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="entities-heading" className={styles.sectionTitle}>Operating Companies &amp; Technical Organizations</h2>
              <div className={styles.advisorGrid}>
                {OPERATING_ENTITIES.map((a, i) => (
                  <ScrollReveal key={a.name} delay={i * 60} direction="up">
                    <SpotlightCard className={styles.advisorCard} spotlightColor="rgba(232, 184, 75, 0.14)">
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

        {/* Referenced Third Parties */}
        <section className={`section ${styles.partnerSection}`} aria-labelledby="partners-heading">
          <div className="container">
            <ScrollReveal>
              <h2 id="partners-heading" className={styles.sectionTitle} style={{ textAlign: 'center' }}>
                Referenced Third-Party Tests &amp; Planned Custodians
              </h2>
              <div className={styles.partnerGrid}>
                {VALIDATION_REFERENCES.map((p, i) => (
                  <ScrollReveal key={p.name} delay={i * 50} direction="up">
                    <SpotlightCard className={styles.partnerCard} spotlightColor="rgba(200, 151, 58, 0.14)">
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
