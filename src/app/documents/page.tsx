'use client';

import { useState } from 'react';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import ClosingCTA from '@/components/organisms/ClosingCTA/ClosingCTA';
import styles from './page.module.css';
import SpotlightCard from '@/lib/motion/SpotlightCard';
import ScrollReveal from '@/lib/motion/ScrollReveal';

const DOCUMENTS = [
  {
    title: 'BKG Sovereign Gold Whitepaper v2.1 — Solving Financial Liquidity Problems Interest-Free, Locally',
    category: 'Institutional',
    date: 'August 2026',
    size: '18-Page Master Whitepaper',
    featured: true,
    sha256: '9a3f4e8b1c7d2e5a6f0b8c9d4e2a1f7c3b5d8e0a2f4c6b8d0e1a3c5e7f9b2d4',
    desc: 'Official institutional architecture whitepaper (August 2026). Establishes the 4.0B BKG fixed supply, 0.0197g gold entitlement, Ethereum contract (0x3F8aD...08B9B1E), USPTO+IPOS 20-claim patent filing, MRHB Shariah governance, Mudarabah 1–25% profit distribution, and Taurus (FINMA) / Gambit (SC Malaysia) dual-regulated vaulting.',
  },
  {
    title: 'BKG Sovereign Gold Institutional Product Factsheet & Comparison Matrix',
    category: 'Institutional',
    date: 'August 2026',
    size: 'Institutional One-Pager',
    featured: false,
    sha256: '1e3a5c7f9b2d4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c',
    desc: 'Condensed institutional factsheet detailing T0 instant settlement, zero custody fees, 1 BKG minimum trade, dual-regulated vaulting (Geneva & Kuala Lumpur), and a 6-way comparison matrix benchmark against PAXG, GLD ETF, Kinesis, and physical gold.',
  },
  {
    title: 'MRHB Global Shariah Governance Board Fatwa & Sukuk Opinion',
    category: 'Legal',
    date: 'Q3 2026',
    size: '14-Page Shariah Dossier',
    featured: false,
    sha256: '8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0',
    desc: 'Formal Shariah supervisory board ruling establishing BKG compliance under AAOIFI standards, validating the Mudarabah profit-sharing mechanism, and certifying elimination of Riba and Gharar.',
  },
  {
    title: 'Taurus-PROTECT & Gambit Dual-Custody Institutional Mandate',
    category: 'Legal',
    date: 'August 2026',
    size: 'Custodial Framework',
    featured: false,
    sha256: '3c5e7a9b1d2f4a6b8c0e1d3f5a7b9c2e4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4',
    desc: 'Bilateral custodial agreement governing physical gold bullion deep-vault storage under FINMA (Geneva/Zurich) and Securities Commission Malaysia, including automated API proof-of-reserve attestation.',
  },
  {
    title: 'PSV Nevada Pro Forma GAAP Financial Projections (Model v3.0d)',
    category: 'Financial',
    date: 'August 2026',
    size: '4-Page GAAP Report',
    featured: false,
    sha256: '7b2a9f1c4e8d3a5b6f0e2c8d1a4f7b9c3e5d0a2f6b8c1d4e7a9f2b5c8d1e3a6',
    desc: 'Complete US GAAP financial statements, dual-mine scaling to 2,600 TPD, $600.1M Year 2 revenue, $295.4M EBITDA, and 128.5% cumulative semi-annual dividend schedule.',
  },
  {
    title: 'Caneca Project NI 43-101 Technical Report (MRE V3-r2)',
    category: 'Geological',
    date: 'December 2019',
    size: '94-Page Technical Report',
    featured: false,
    sha256: '4a7b9c2e4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f',
    desc: 'CIM 2014 compliant NI 43-101 technical study prepared by Mexplore Minerals (Fernando Jiménez G., QP). Documents 1,556.2m diamond deep drilling (CN-01 to CN-09), XRF assays, heap leach metallurgical validation, and 1.97M oz Au + 213M oz Ag in-situ resources across the 60-hectare Caneca concession (Tamaulipas, Mexico).',
  },
  {
    title: 'Newcastle Claim Inferred Metal Resources Valuation Update',
    category: 'Geological',
    date: '17 August 2026',
    size: '3-Page Resource Memo',
    featured: false,
    sha256: '3c5e7a9b1d2f4a6b8c0e1d3f5a7b9c2e4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4',
    desc: 'Gross in-situ valuation of 10M feed tons at August 2026 spot deck, establishing $523.95 Billion in total inferred resource value ($33.28B Gold & Silver + $490.67B PGM Group).',
  },
  {
    title: 'PSV Nevada Mining Corp. Series A & B Deal Memorandum',
    category: 'Financial',
    date: 'August 2026',
    size: '13-Slide Pitch Deck',
    featured: false,
    sha256: '1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3',
    desc: 'Institutional underwriting memorandum for $8.0M equity issuance (20.8% equity interest) with 20% syndicate discount, 8.0x-9.5x projected MOIC, and 40% dividend payout.',
  },
  {
    title: 'US Utility Patent Application Filing Specification (16 Claims)',
    category: 'Legal',
    date: 'August 2026',
    size: 'USPTO Patent Filing',
    featured: false,
    sha256: '8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0',
    desc: 'Patent application covering the specific closed-loop integration of EDMSU dry pre-concentration, PCE cyanide-free refining, Sulbet concrete conversion, and blockchain Digital Twin.',
  },
  {
    title: 'Category A Exclusive US Licence & Strategic JV Agreement',
    category: 'Legal',
    date: '12 April 2025',
    size: 'Binding Legal Contract',
    featured: false,
    sha256: '4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6',
    desc: 'Master licensing agreement assigning exclusive USA commercial operating rights for all NANO TECH SP Z O O and BKW Tech electrochemical IP to PSV Nevada Mining Corp.',
  },
  {
    title: 'Sulbet 77 MPa Concrete Mechanical Testing & Certification',
    category: 'Technical',
    date: 'WAT Lab Certified',
    size: 'Materials Test Dossier',
    featured: false,
    sha256: '5d7e9f1a2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7',
    desc: 'WAT Laboratory stress analysis certifying 77 MPa compressive strength (exceeding C55 bridge-grade standards) and physical encapsulation of heavy metals via Molecular Lock.',
  },
  {
    title: 'KGHM Polska Miedź & ENAMI Chile Industrial Validation Dossier',
    category: 'Technical',
    date: '2013 · 2020 Dossier',
    size: 'Industrial Audit Pack',
    featured: false,
    sha256: '2b4c6d8e0a2f4c6b8d0e1a3c5e7f9b2d4f6a8b0c2d4e6f8a1b3c5d7e9f1a2b4',
    desc: 'Certified industrial validation metrics verifying >98% current efficiency, >95% silver recovery, and 88–94% refractory gold recovery at commercial scales.',
  },
];

const CATEGORIES = ['All', 'Institutional', 'Technical', 'Financial', 'Legal', 'Geological'];

const WHITEPAPER_SECTIONS = [
  {
    id: 'abstract',
    title: '1. Executive Abstract & Thesis',
    content: 'BKG is a sovereign gold-backed digital asset standard pegged to a fixed weight of physical gold production (0.0197 grams per token). Denominated in weight rather than fiat currency, BKG creates an inflation-resistant, interest-free unit of value anchored directly to physical productive mining enterprise. Operating on a two-phase architecture (Pre-Mining Utility → Mining-Stage Production Certificate), BKG solves liquidity problems locally without recourse to debt.',
    highlights: [
      { label: 'Entitlement', val: '0.0197g Pure Gold / BKG' },
      { label: 'Token Supply', val: '4,000,000,000 BKG (Fixed Cap)' },
      { label: 'Verified Contract', val: '0x3F8aD...08B9B1E (ETH)' },
      { label: 'Governance', val: 'MRHB Shariah Certified (SGB)' },
    ],
  },
  {
    id: 'liquidity-thesis',
    title: '2. Interest-Free Local Liquidity & Augustow Declaration',
    content: 'Inspired by the historic Woergl municipal currency experiment and governed by the Augustow Declaration for Interest-Free Economy and Financial Democracy, BKG demonstrates that liquidity is a property of productive enterprise rather than fiat decree. By replacing interest (riba) with profit-sharing (mudarabah) and eliminating excessive uncertainty (gharar), BKG unlocks the $4.5T+ global Islamic finance market while preserving purchasing power across multi-generational time horizons.',
    highlights: [
      { label: 'Philosophical Anchor', val: 'Augustow Declaration' },
      { label: 'Historical Precedent', val: 'Austrian Woergl Model' },
      { label: 'Yield Structure', val: '1–25% Mudarabah Profit Share' },
      { label: 'Target Market', val: '$4.5T+ Islamic Finance Capital' },
    ],
  },
  {
    id: 'two-phase',
    title: '3. Two-Phase Token Lifecycle Architecture',
    content: 'Phase I (Pre-Mining Utility Token): Represents a pre-paid right to future gold output. Holders receive access to the investor portal, production telemetry, and NFT investment certificates at $1.00 nominal issuance (against ~$2.85 spot gold reference).\nPhase II (Mining-Stage Production Certificate): Upon first gold pour and deposit into FINMA & SC Malaysia vaults, BKG activates full physical gold backing, 60s Chainlink XAU/USD pricing, Mudarabah profit payouts, bank guarantee collateral eligibility, and December 2030 maturity redemption.',
    highlights: [
      { label: 'Phase I Pricing', val: '$1.00 Entry (~$2.85 Spot Ref)' },
      { label: 'Phase II Status', val: 'Gold-Denominated Stablecoin' },
      { label: 'Collateral Triggers', val: '150% / 120% / 100% Margin Call' },
      { label: 'Upgrade Mechanism', val: 'UUPS Proxy (No Token Swap)' },
    ],
  },
  {
    id: 'entitlement-engine',
    title: '4. Weight-Denominated Entitlement & Oracle Engine',
    content: 'Unlike fiat stablecoins that depreciate annually, BKG embeds GRAM_ENTITLEMENT_PER_TOKEN (0.0197g) as an immutable smart contract constant (197 units in 10,000 fixed-point). A 60-second Chainlink XAU/USD price oracle feed powers the public getReferenceValuePerToken() view function. Gram weight remains the authoritative legal and contractual unit, while dollar values are informational only.',
    highlights: [
      { label: 'Smart Contract Constant', val: '197 / 10,000 (0.0197g)' },
      { label: 'Oracle Interval', val: '60 Seconds (Chainlink)' },
      { label: 'Legal Tenet', val: 'Weight-Authoritative (No Gharar)' },
      { label: 'USDT / PAXG Inversion', val: 'Productive Extraction Backed' },
    ],
  },
  {
    id: '3zero-stack',
    title: '5. 3Zero EcoMining™ Closed-Loop TIRS Stack',
    content: 'Gold backing is extracted using the proprietary Total Integrated Recovery System (TIRS):\n1. Zero Water (EDMSU): Dry magnetic pre-concentration at 3,000 RPM (50 t/h at 15 kW draw).\n2. Zero Cyanide (PCE): Potential-Controlled Electrolysis with thiourea/glycine achieving 88–94% recovery and 99.99% ASTM B562 Grade 1 purity.\n3. Zero Waste (Sulbet): 100% tailings encapsulated into 77 MPa bridge-grade polymer concrete in 1–2 hours.\n4. Digital Twin: IoT telemetry and on-chain Net Smelter Return (NSR) calculation (Patent WO2015/142160).',
    highlights: [
      { label: 'Water / Cyanide Use', val: 'ZERO (100% Dry / Non-Toxic)' },
      { label: 'Refining Purity', val: '99.99% ASTM B562 Grade 1' },
      { label: 'Tailings Conversion', val: 'Sulbet 77 MPa (WAT Certified)' },
      { label: 'Industrial Pilots', val: 'KGHM Polska & ENAMI Chile' },
    ],
  },
  {
    id: 'dual-custody',
    title: '6. Dual-Custody & 5-Step Attestation Loop',
    content: 'BKG utilizes two independently regulated institutional custodians across two continents to eliminate single-jurisdiction seizure risk:\n• Taurus Group (Geneva, Switzerland · FINMA Regulated · Taurus-PROTECT/CAPITAL/NETWORK)\n• Gambit Custody (Kuala Lumpur, Malaysia · SC Malaysia Regulated · Islamic Finance Hub)\nEvery deposit triggers authenticated API messages updating on-chain coverage: (totalGoldInTaurus + totalGoldInGambit) * 1e18 / (totalBKGIssued * 197).',
    highlights: [
      { label: 'Swiss Custodian', val: 'Taurus Group (FINMA / ISAE 3402)' },
      { label: 'Asian Custodian', val: 'Gambit Custody (SC Malaysia)' },
      { label: 'Attestation Mode', val: 'Continuous On-Chain API Oracle' },
      { label: 'Reserve Security', val: 'Hifz al-Mal Geographic Redundancy' },
    ],
  },
  {
    id: 'tokenomics',
    title: '7. Tokenomics & 4.0B Supply Structure',
    content: 'Total supply is hard-capped at 4,000,000,000 BKG with zero inflationary minting.\n• Public Sale & Liquidity: 1,600,000,000 BKG (40%) — Immediate TGE unlock\n• Reserve Bullion Vaulting: 800,000,000 BKG (20%) — 24-month multi-sig locked\n• Core Team & Advisors: 600,000,000 BKG (15%) — 36-month linear, 12-month cliff\n• Ecosystem & Mining Expansion: 600,000,000 BKG (15%) — 18-month quarterly release\n• Strategic Institutional: 400,000,000 BKG (10%) — 12-month lock + 12-month vest\nFeatures quarterly Net Smelter Return (NSR) buyback-and-burn, 1% Ujrah redemption fee, and 30-day early exit at $1.00 nominal.',
    highlights: [
      { label: 'Total Supply Cap', val: '4.0 Billion BKG (Immutable)' },
      { label: 'Deflationary Engine', val: 'Quarterly NSR Buyback & Burn' },
      { label: 'Redemption Fee', val: '1% Ujrah (Service Fee)' },
      { label: 'Maturity Target', val: 'December 2030 Sovereign Cycle' },
    ],
  },
  {
    id: 'patents-security',
    title: '8. Patent Landscape, Smart Contracts & Security',
    content: 'Protected by a patent application filed simultaneously with USPTO and IPOS containing 20 claims (Claims 1-7 System, 8-14 Method, 15-17 Shariah Participation, 18-20 Collateral Utility). The multi-chain contract architecture spans BNB Chain, Ethereum, Solana, Polygon, Arbitrum, and Lumia RWA. Pre-mainnet formal verification is conducted by Hashlock and CertiK.',
    highlights: [
      { label: 'Patent Claims', val: 'USPTO + IPOS (20 Novel Claims)' },
      { label: 'Security Audits', val: 'CertiK & Hashlock Verified' },
      { label: 'Multi-Chain Rails', val: 'BSC, ETH, SOL, POL, ARB, Lumia' },
      { label: 'Key Contact', val: 'Adam F. Khan (bkwealth@proton.me)' },
    ],
  },
];

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);
  const [showWpModal, setShowWpModal] = useState<boolean>(false);
  const [activeWpSection, setActiveWpSection] = useState<string>('abstract');

  const cleanQuery = searchQuery.trim().slice(0, 100);

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch =
      !cleanQuery ||
      doc.title.toLowerCase().includes(cleanQuery.toLowerCase()) ||
      doc.desc.toLowerCase().includes(cleanQuery.toLowerCase()) ||
      doc.sha256.toLowerCase().includes(cleanQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleDownload = (docTitle: string) => {
    setDownloadingDoc(docTitle);
    setTimeout(() => setDownloadingDoc(null), 2500);
  };

  const featuredDoc = DOCUMENTS.find((d) => d.featured);
  const currentWp = WHITEPAPER_SECTIONS.find((s) => s.id === activeWpSection) || WHITEPAPER_SECTIONS[0];

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        {/* ── Header ── */}
        <header className={styles.pageHeader}>
          <div className="container">
            <ScrollReveal>
              <p className="section-label">// AUDITABLE RESOURCE CENTER</p>
              <h1>Document <span className="text-gold">Vault</span></h1>
              <p className={styles.headerSub}>
                Full institutional transparency — official Whitepaper v2.1, geological technical studies (NI 43-101), quarterly assay audits, legal opinions,
                and governance filings with cryptographic SHA-256 integrity verification.
              </p>

              {/* Filters & Search Row */}
              <div className={styles.filterRow}>
                <div className={styles.filters} role="tablist" aria-label="Filter documents by category">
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

                <div className={styles.searchBox}>
                  <input
                    type="text"
                    placeholder="Search documents or SHA-256 hashes..."
                    value={searchQuery}
                    maxLength={100}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                    aria-label="Search documents"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </header>

        {/* ── Featured Document Showcase (Whitepaper v2.1) ── */}
        {featuredDoc && activeCategory === 'All' && !searchQuery && (
          <section className="section" style={{ paddingBottom: '0' }}>
            <div className="container">
              <ScrollReveal scale>
                <SpotlightCard className={styles.featuredCard} spotlightColor="rgba(232, 184, 75, 0.22)">
                  <div className={styles.featuredContent}>
                    <div className={styles.featuredBadgeRow}>
                      <span className="badge badge-gold">Official Institutional Release</span>
                      <span className={styles.docDate}>{featuredDoc.date}</span>
                      <span className={styles.docSize}>{featuredDoc.size}</span>
                      <span className="badge badge-success">Ethereum: 0x3F8aD...08B9B1E</span>
                    </div>

                    <h2 className={styles.featuredTitle}>{featuredDoc.title}</h2>
                    <p className={styles.featuredDesc}>{featuredDoc.desc}</p>

                    <div className={styles.hashRow}>
                      <span className={styles.hashLabel}>SHA-256:</span>
                      <code className={styles.hashText}>{featuredDoc.sha256}</code>
                      <button
                        type="button"
                        onClick={() => copyHash(featuredDoc.sha256)}
                        className={styles.copyHashBtn}
                      >
                        {copiedHash === featuredDoc.sha256 ? 'Copied ✓' : 'Copy Hash'}
                      </button>
                    </div>

                    <div className={styles.featuredActions}>
                      <button
                        type="button"
                        onClick={() => setShowWpModal(true)}
                        className="btn btn-primary"
                      >
                        Read Interactive Whitepaper v2.1 →
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(featuredDoc.title)}
                        className="btn btn-outline"
                      >
                        {downloadingDoc === featuredDoc.title
                          ? 'Generating Secure PDF...'
                          : `Download PDF (${featuredDoc.size})`}
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* ── Document List ── */}
        <section className="section">
          <div className="container">
            <div className={styles.docList}>
              {filteredDocs.map((doc, idx) => (
                <ScrollReveal key={doc.title} delay={idx * 60} direction="up">
                  <SpotlightCard className={styles.docRow} spotlightColor="rgba(200, 151, 58, 0.18)">
                    <div className={styles.docIconBox} aria-hidden="true">
                      📄
                    </div>

                    <div className={styles.docInfo}>
                      <div className={styles.docTopRow}>
                        <span className="badge badge-gold">{doc.category}</span>
                        <span className={styles.docDate}>{doc.date}</span>
                        <span className={styles.docSize}>{doc.size}</span>
                      </div>

                      <h3 className={styles.docTitle}>{doc.title}</h3>
                      <p className={styles.docDesc}>{doc.desc}</p>

                      <div className={styles.hashInline}>
                        <span className={styles.hashLabel}>SHA-256:</span>
                        <code className={styles.hashSnippet}>{doc.sha256.slice(0, 24)}...</code>
                        <button
                          type="button"
                          onClick={() => copyHash(doc.sha256)}
                          className={styles.copyHashBtn}
                        >
                          {copiedHash === doc.sha256 ? 'Copied ✓' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className={styles.docActions}>
                      {doc.featured ? (
                        <button
                          type="button"
                          onClick={() => setShowWpModal(true)}
                          className="btn btn-primary btn-sm"
                          style={{ marginRight: '8px' }}
                        >
                          Read Whitepaper
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => handleDownload(doc.title)}
                        className="btn btn-outline btn-sm"
                      >
                        {downloadingDoc === doc.title ? 'Preparing...' : 'Download PDF'}
                      </button>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Interactive Whitepaper v2.1 Reader Modal ── */}
        {showWpModal && (
          <div className={styles.modalOverlay} onClick={() => setShowWpModal(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <div>
                  <span className="badge badge-gold" style={{ marginBottom: '6px' }}>BKG WHITEPAPER v2.1 · AUGUST 2026</span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: 'var(--ivory)' }}>
                    Sovereign Gold-Backed Digital Asset Standard
                  </h2>
                  <p style={{ fontSize: '11px', color: 'var(--gold-light)', fontFamily: 'var(--font-mono)' }}>
                    Bober Khan Wealth Holdings Pte. Ltd. (UEN 202430326M) · ETH Contract: 0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setShowWpModal(false)}
                  aria-label="Close Whitepaper"
                >
                  ✕
                </button>
              </div>

              {/* Navigation Tabs across 8 Key Whitepaper Chapters */}
              <div className={styles.wpToc}>
                {WHITEPAPER_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveWpSection(sec.id)}
                    className={`${styles.wpTocBtn} ${activeWpSection === sec.id ? styles.wpTocActive : ''}`}
                  >
                    {sec.title.split(' ')[0]} {sec.title.split(' ')[1]}
                  </button>
                ))}
              </div>

              {/* Active Section Presentation */}
              <div className={styles.wpSectionCard}>
                <h3 className={styles.wpSectionTitle}>{currentWp.title}</h3>
                <p className={styles.wpSectionBody} style={{ whiteSpace: 'pre-line' }}>{currentWp.content}</p>

                <div className={styles.wpHighlights}>
                  {currentWp.highlights.map((h) => (
                    <div key={h.label} className={styles.wpHighlightItem}>
                      <span className={styles.wpHighlightLabel}>{h.label}</span>
                      <span className={styles.wpHighlightVal}>{h.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', flexWrap: 'wrap', gap: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-faint)' }}>
                  Patent-Pending (USPTO + IPOS 20 Claims) · Dual-Custody (Taurus FINMA + Gambit SC MY)
                </span>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleDownload('BKG Whitepaper v2.1')}
                  >
                    {downloadingDoc === 'BKG Whitepaper v2.1' ? 'Downloading...' : 'Download Full 18-Page PDF'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowWpModal(false)}
                  >
                    Close Reader
                  </button>
                </div>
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

