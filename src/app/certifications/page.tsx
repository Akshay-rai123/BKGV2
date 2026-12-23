'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';
import { CUSTODY, SITE, TOKEN, WHITEPAPER } from '@/lib/data/siteTruth';

interface ProofItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  status: string;
  statusKind: 'verified' | 'pending' | 'archive';
  category: string;
  refNote: string;
  summary: string;
  publicHref?: string;
  publicLabel?: string;
}

const PROOF_ITEMS: ProofItem[] = [
  {
    id: 'acra',
    title: 'Singapore ACRA Company Registration',
    issuer: 'Accounting and Corporate Regulatory Authority (ACRA), Singapore',
    date: 'Incorporated 25 July 2024',
    status: 'Public Registry · UEN 202430326M',
    statusKind: 'verified',
    category: 'Corporate & Legal',
    refNote: `UEN ${SITE.uen}`,
    summary: `${SITE.entityName} is an Exempt Private Company registered in Singapore. Registered office: ${SITE.office}. Confirm directly on Singapore’s public BizFile+ registry using UEN ${SITE.uen}.`,
    publicHref: 'https://www.bizfile.gov.sg',
    publicLabel: 'Verify UEN on BizFile+ ↗',
  },
  {
    id: 'whitepaper',
    title: WHITEPAPER.title,
    issuer: SITE.entityName,
    date: WHITEPAPER.date,
    status: `Public PDF · ${WHITEPAPER.pageCount} Pages`,
    statusKind: 'verified',
    category: 'Corporate & Legal',
    refNote: WHITEPAPER.filename,
    summary: WHITEPAPER.note,
    publicHref: WHITEPAPER.url,
    publicLabel: `Download ${WHITEPAPER.pageCount}-Page Summary PDF`,
  },
  {
    id: 'patent-app',
    title: 'Utility Patent Applications (Pending Examination)',
    issuer: 'USPTO (USA) & IPOS (Singapore)',
    date: 'Submitted August 2026',
    status: 'Pending Examination',
    statusKind: 'pending',
    category: 'Patents & Tests',
    refNote: 'Public patent publication number pending',
    summary: 'Patent applications covering integrated dry magnetic separation, cyanide-free electrochemical recovery, tailings concrete, and digital-twin tracking. Filing does not guarantee patent grant. Public docket links will be added upon publication.',
  },
  {
    id: 'osman-patent',
    title: 'Digital Twin Mineral Recovery Patent (WO2015/142160)',
    issuer: 'WIPO PCT Filing · Reported Assigned to Bober Khan',
    date: '2015 Publication',
    status: 'Archive Reference',
    statusKind: 'archive',
    category: 'Patents & Tests',
    refNote: 'WO2015/142160',
    summary: 'Foundational patent publication for blockchain-anchored digital-twin telemetry. Assignment documentation is pending public upload to the Vault.',
  },
  {
    id: 'kghm',
    title: 'Industrial PCE Extraction Test Summary',
    issuer: 'KGHM Polska Miedź (Poland)',
    date: '2013',
    status: 'Prior Test · Report Pending Upload',
    statusKind: 'archive',
    category: 'Patents & Tests',
    refNote: 'KGHM 2013 pilot (summary cited)',
    summary: 'Historical industrial test cited for cyanide-free electrochemical extraction efficiency. Full signed third-party test report is not yet hosted publicly on this site.',
  },
  {
    id: 'enami',
    title: 'Polymetallic Extraction Pilot Summary',
    issuer: 'ENAMI (Chile)',
    date: '2020',
    status: 'Prior Test · Report Pending Upload',
    statusKind: 'archive',
    category: 'Patents & Tests',
    refNote: 'ENAMI 2020 pilot (summary cited)',
    summary: 'Historical pilot testing cited for polymetallic recovery without cyanide. Full signed pilot report is pending public posting.',
  },
  {
    id: 'sulbet',
    title: 'Sulbet Polymer Concrete Lab Testing Summary',
    issuer: 'WAT Testing Institute (Warsaw, Poland)',
    date: '2023 / Jul 2026 summary',
    status: 'Lab Result · PDF Pending Upload',
    statusKind: 'archive',
    category: 'Patents & Tests',
    refNote: '77 MPa sample strength reported',
    summary: 'Laboratory compressive testing reported 77 MPa on polymer-concrete samples encapsulating mine tailings. Nevada commercial-scale materials approvals are still required.',
  },
  {
    id: 'custody',
    title: 'Planned Third-Party Vault Custody (Taurus & Gambit)',
    issuer: 'Taurus Group (Switzerland) & Gambit Custody (Malaysia)',
    date: 'Updated Dec 2026',
    status: 'Agreement Summaries Pending',
    statusKind: 'pending',
    category: 'Custody & Security',
    refNote: 'Custodians regulated; BKG is not',
    summary: CUSTODY.disclosure,
  },
  {
    id: 'audits',
    title: 'Smart Contract Security Audits (CertiK & Hashlock)',
    issuer: 'CertiK & Hashlock (Planned)',
    date: 'Target Q1 2027',
    status: 'Scheduled · Not Yet Published',
    statusKind: 'pending',
    category: 'Custody & Security',
    refNote: `${TOKEN.contractAddress} (explorer link pending)`,
    summary: `${TOKEN.auditStatus}. We removed premature “Passed” badges until signed auditor reports and public explorer links are live.`,
  },
  {
    id: 'shariah',
    title: 'Shariah Governance Review (MRHB)',
    issuer: 'MRHB Shariah Governance Board (Referenced)',
    date: '2026',
    status: 'Signed Opinion Pending Public Upload',
    statusKind: 'pending',
    category: 'Shariah & Legal',
    refNote: 'Public fatwa PDF pending posting',
    summary: 'Mudarabah profit-sharing and Digital Sukuk compliance statements referenced in Whitepaper v2.1. The signed Shariah opinion PDF is pending public release.',
  },
  {
    id: 'ni43101',
    title: 'Caneca Claim NI 43-101 Technical Report (Mexico — NOT Nevada)',
    issuer: 'Mexplore Minerals / Fernando Jiménez G. (QP)',
    date: '27 December 2019',
    status: 'Separate Mexico Claim · Not Nevada',
    statusKind: 'archive',
    category: 'Geological Reports',
    refNote: 'Caneca Claim #221621, Tamaulipas, Mexico',
    summary: 'Independent 2019 technical report covering a 60-hectare pipeline claim in Tamaulipas, Mexico — NOT the PSV Nevada site in the United States. Full 94-page PDF is not yet hosted publicly here; available upon request.',
  },
];

const CATEGORIES = ['All', 'Corporate & Legal', 'Custody & Security', 'Patents & Tests', 'Shariah & Legal', 'Geological Reports'];

export default function CertificationsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = PROOF_ITEMS.filter((item) => activeCategory === 'All' || item.category === activeCategory);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">PUBLIC PROOF &amp; STATUS</p>
              <h1>What Is <span className="text-gold">Verified</span> vs. Pending</h1>
              <p className={styles.headerSub}>
                No fake download spinners or self-issued badges. Each item below clearly states whether a public record is live today,
                or still pending publication. Last updated {SITE.dataAsOf}.
              </p>

              <div className={styles.filters} role="tablist" aria-label="Filter proof items">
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
            <div className={styles.certGrid}>
              {filtered.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 50} direction="up">
                  <SpotlightCard className={styles.certCard} spotlightColor="rgba(200, 151, 58, 0.16)">
                    <div className={styles.certTop}>
                      <span className={`badge ${item.statusKind === 'verified' ? 'badge-success' : 'badge-gold'}`}>
                        {item.status}
                      </span>
                      <span className={styles.certCategory}>{item.category}</span>
                    </div>

                    <h3 className={styles.certTitle}>{item.title}</h3>
                    <p className={styles.certSummary}>{item.summary}</p>

                    <div className={styles.certMeta}>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Issuer:</span>
                        <span className={styles.metaVal}>{item.issuer}</span>
                      </div>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Date:</span>
                        <span className={styles.metaVal}>{item.date}</span>
                      </div>
                      <div className={styles.metaRow}>
                        <span className={styles.metaLabel}>Reference:</span>
                        <code className={styles.metaValMono}>{item.refNote}</code>
                      </div>
                    </div>

                    <div className={styles.certActions}>
                      {item.publicHref ? (
                        <a
                          href={item.publicHref}
                          target={item.publicHref.startsWith('http') ? '_blank' : undefined}
                          rel={item.publicHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                          download={item.publicHref.endsWith('.pdf') ? WHITEPAPER.filename : undefined}
                          className="btn btn-primary btn-sm"
                          style={{ width: '100%', textAlign: 'center' }}
                        >
                          {item.publicLabel}
                        </a>
                      ) : (
                        <a
                          href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent(`Document Request: ${item.title}`)}`}
                          className="btn btn-outline btn-sm"
                          style={{ width: '100%', textAlign: 'center' }}
                        >
                          Request Document via Email
                        </a>
                      )}
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>

            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <Link href="/documents" className="btn btn-outline">
                Open Full Public Document Vault →
              </Link>
            </div>
          </div>
        </section>

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
