/**
 * Single Source of Truth for Bober Khan Gold (BKG) facts, tokenomics,
 * timeline, custody statements, and corporate identity.
 *
 * Every page and component imports from this file so numbers, dates,
 * domain names, and compliance statements never contradict each other.
 */

export const SITE = {
  brandName: 'Bober Khan Gold',
  shortName: 'BKG',
  ticker: 'BKG',
  domain: 'https://bkgwealth.com',
  host: 'bkgwealth.com',
  contactEmail: 'institutional@bkgwealth.com',
  entityName: 'BOBER KHAN WEALTH HOLDINGS PTE. LTD.',
  uen: '202430326M',
  office: 'Thong Chai Building, 50 Chin Swee Road #09-004, Singapore 169874',
  dataAsOf: '13 December 2026',
  legalVersionDate: 'December 2026 (Draft — pending final securities counsel review)',
} as const;

export const TOKEN = {
  ticker: 'BKG',
  totalSupply: 4_000_000_000,
  totalSupplyFormatted: '4,000,000,000 BKG',
  totalSupplyShort: '4.0B BKG',
  goldGramsPerToken: 0.0197,
  seedPriceUSD: 1.0,
  seedBonusPercent: 25,
  contractAddress: '0x3F8aD19a27c09E973bA613E994B69Ac3f08B9B1E',
  contractStatus: 'Reference address from Whitepaper v2.1 · Explorer verification link pending',
  auditStatus: 'Smart contract security audits (CertiK & Hashlock) scheduled — not yet published',
  backingLabel: 'Pre-production forward claim (1:1 vaulted bullion target activates after first verified pour)',
  backingShort: 'Forward Claim · 0.0197g Target',
  backingRatioLabel: 'Target 1:1 after first verified gold pour (pre-production stage as of Dec 2026)',
  targetMaturity: 'December 2030',
} as const;

export const CUSTODY = {
  shortNote: 'Planned vault custody via regulated third-party providers (Taurus Group, Switzerland; Gambit Custody, Malaysia). Bober Khan Gold itself is not regulated by FINMA or SC Malaysia.',
  swissPartner: 'Taurus Group (Geneva, Switzerland — regulated by FINMA as a securities firm)',
  malaysiaPartner: 'Gambit Custody (Kuala Lumpur, Malaysia — regulated under SC Malaysia framework)',
  disclosure:
    'Taurus Group and Gambit Custody are regulated in their respective jurisdictions. Their regulatory licenses apply to the custodians, not to Bober Khan Wealth Holdings Pte. Ltd. or the BKG token. Executed custody agreement summaries are pending public posting.',
} as const;

export interface AllocationSlice {
  id: string;
  label: string;
  pct: number;
  tokens: string;
  color: string;
  vesting: string;
}

/** Canonical 4.0B BKG supply allocation (matches Whitepaper v2.1 summary). */
export const TOKEN_ALLOCATIONS: AllocationSlice[] = [
  {
    id: 'public-sale',
    label: 'Public Pre-Sale & Market Liquidity',
    pct: 40,
    tokens: '1,600,000,000',
    color: '#C8973A',
    vesting: 'Staged across pre-sale rounds and exchange liquidity. Individual round lockups apply before full unlock.',
  },
  {
    id: 'reserve',
    label: 'Reserve Bullion Vaulting Allocation',
    pct: 20,
    tokens: '800,000,000',
    color: '#E8B84B',
    vesting: '24-month multi-sig lock designated to support physical bullion reserve matching after first gold pour.',
  },
  {
    id: 'team',
    label: 'Core Team & Advisors',
    pct: 15,
    tokens: '600,000,000',
    color: '#F5D98A',
    vesting: '12-month cliff from token generation event (TGE), followed by 36-month linear vesting.',
  },
  {
    id: 'ecosystem',
    label: 'Mine Operations & Ecosystem Expansion',
    pct: 15,
    tokens: '600,000,000',
    color: '#8C6826',
    vesting: '18-month quarterly release funding Nevada ramp-up and pipeline concessions.',
  },
  {
    id: 'strategic',
    label: 'Strategic Partners',
    pct: 10,
    tokens: '400,000,000',
    color: '#34D399',
    vesting: '12-month lock followed by 12-month linear vesting.',
  },
];

export interface PresaleTier {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  min: string;
  bonus: string;
  allocation: string;
  status: string;
  window: string;
  vesting: string;
  active: boolean;
}

/** Single dated pre-sale schedule (reconciles round pool with 1.6B public/liquidity slice: 1.4B pre-sale + 200M liquidity). */
export const PRESALE_TIERS: PresaleTier[] = [
  {
    id: 'phase-1',
    name: 'Phase 1: Seed Round',
    price: '$1.00',
    priceNum: 1.0,
    min: '$1,000',
    bonus: '+25% Bonus',
    allocation: '400,000,000 BKG',
    status: 'OPEN NOW',
    window: 'Q4 2026 – Q1 2027 (no fixed countdown timer)',
    vesting: 'Allocation recorded now; 10% released at TGE (planned Q2 2027), 6-month cliff from TGE, then 18-month linear release.',
    active: true,
  },
  {
    id: 'phase-2',
    name: 'Phase 2: Strategic Round',
    price: '$1.25',
    priceNum: 1.25,
    min: '$25,000',
    bonus: '+15% Bonus',
    allocation: '450,000,000 BKG',
    status: 'PLANNED · Q1–Q2 2027',
    window: 'Following Seed Round & published audit completion',
    vesting: '15% at TGE, 4-month cliff from TGE, then 14-month linear release.',
    active: false,
  },
  {
    id: 'phase-3',
    name: 'Phase 3: Whitelist Round',
    price: '$1.50',
    priceNum: 1.5,
    min: '$1,000',
    bonus: '+8% Bonus',
    allocation: '350,000,000 BKG',
    status: 'PLANNED · Q2 2027',
    window: 'Preceding public token generation event',
    vesting: '20% at TGE, 2-month cliff from TGE, then 10-month linear release.',
    active: false,
  },
  {
    id: 'phase-4',
    name: 'Phase 4: Public Token Launch (TGE)',
    price: '$1.75',
    priceNum: 1.75,
    min: '$250',
    bonus: '0% Standard',
    allocation: '200,000,000 BKG (+200M liquidity reserve)',
    status: 'TARGET · Q3 2027',
    window: 'Target public launch after third-party security audits',
    vesting: '100% unlocked at TGE; broader CEX/DEX listings targeted for 2028.',
    active: false,
  },
];

export const WHITEPAPER = {
  title: 'BKG Whitepaper v2.1 — Executive Summary PDF',
  filename: 'BKG-Sovereign-Gold-Whitepaper-v2.1.pdf',
  url: '/documents/BKG-Sovereign-Gold-Whitepaper-v2.1.pdf',
  pageCount: 3,
  date: 'August 2026',
  note: 'Public downloadable file is currently the 3-page executive summary PDF. The full 18-page technical edition will be published to this URL upon final legal sign-off.',
} as const;

export interface RoadmapPhase {
  phase: string;
  period: string;
  title: string;
  status: 'complete' | 'current' | 'upcoming';
  desc: string;
  milestones: { title: string; date: string; done: boolean }[];
}

/** Single dated timeline used on both Home and /roadmap. */
export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    period: '2013–2024',
    title: 'Extraction Research, Lab Tests & Incorporation',
    status: 'complete',
    desc: 'Independent industrial tests of cyanide-free extraction, tailings concrete testing, patent assignment, and Singapore corporate incorporation.',
    milestones: [
      { title: 'KGHM Polska Miedź electrochemical extraction test (>98% current efficiency reported)', date: '2013', done: true },
      { title: 'Digital Twin patent (WO2015/142160) assigned to Bober Khan', date: '2015', done: true },
      { title: 'Caneca Claim (Mexico) NI 43-101 technical report filed by Mexplore Minerals', date: 'Dec 2019', done: true },
      { title: 'ENAMI Chile polymetallic extraction pilot (>95% silver recovery reported)', date: '2020', done: true },
      { title: 'WAT Warsaw lab testing of Sulbet concrete (77 MPa reported)', date: '2023', done: true },
      { title: 'Bober Khan Wealth Holdings Pte. Ltd. incorporated in Singapore (UEN 202430326M)', date: 'Jul 2024', done: true },
    ],
  },
  {
    phase: 'Phase 2',
    period: '2025–Q3 2026',
    title: 'US Licence, Patent Filings & Shariah Framework',
    status: 'complete',
    desc: 'Execution of the Category A exclusive US technology licence, patent filing preparation, Whitepaper v2.1 summary release, and custody onboarding discussions.',
    milestones: [
      { title: 'Category A exclusive US licensing agreement executed with PSV Nevada', date: 'Apr 2025', done: true },
      { title: 'Sulbet & TIRS technical documentation compiled', date: 'Jul 2026', done: true },
      { title: 'USPTO & IPOS patent application submitted (pending examination)', date: 'Aug 2026', done: true },
      { title: 'Whitepaper v2.1 executive summary PDF published', date: 'Aug 2026', done: true },
    ],
  },
  {
    phase: 'Phase 3',
    period: 'Q4 2026–Q2 2027',
    title: 'Seed Round, Independent Audits & First Nevada Production',
    status: 'current',
    desc: 'Open Seed Round allocation tracking, complete and publish third-party smart contract security audits, post public custody summaries, and commission pilot processing in Nevada.',
    milestones: [
      { title: 'Phase 1 Seed Round open (pre-production forward-claim allocations)', date: 'Q4 2026', done: true },
      { title: 'Complete & publish CertiK and Hashlock smart contract audits', date: 'Q1 2027', done: false },
      { title: 'Publish signed custody agreement summaries & legal counsel opinion', date: 'Q1 2027', done: false },
      { title: 'Vander Mine pilot processing ramp (initial target: 100 TPD)', date: 'Q2 2027', done: false },
      { title: 'First verified gold pour & vault deposit (activates 1:1 backing phase)', date: 'Q2 2027', done: false },
    ],
  },
  {
    phase: 'Phase 4',
    period: 'Q3 2027',
    title: 'Public Token Launch (TGE) & Initial Distributions',
    status: 'upcoming',
    desc: 'Target public token generation event after audits and first verified gold pour, initiating token unlock schedules and initial production reporting.',
    milestones: [
      { title: 'Phase 4 Public Token Launch (TGE) — starts vesting cliffs & TGE unlocks', date: 'Q3 2027', done: false },
      { title: 'Activate Chainlink reserve attestation feed post-pour', date: 'Q3 2027', done: false },
      { title: 'Begin quarterly operational profit-share reporting (variable, not guaranteed)', date: 'Q4 2027', done: false },
    ],
  },
  {
    phase: 'Phase 5',
    period: '2028–2030',
    title: 'Exchange Listings, Expansion & Redemption Target',
    status: 'upcoming',
    desc: 'Broader exchange listings targeted for 2028, expansion into secondary concessions (Caneca, Madagascar, Romania), and target December 2030 redemption cycle.',
    milestones: [
      { title: 'Broader centralized & decentralized exchange listings (subject to listing approvals)', date: '2028', done: false },
      { title: 'Further drilling and feasibility work on Caneca (Mexico) & pipeline sites', date: '2028–2029', done: false },
      { title: 'Target sovereign physical bullion redemption cycle', date: 'Dec 2030', done: false },
    ],
  },
];

export interface AnnouncementItem {
  id: number;
  tag: string;
  isoDate: string; // Used for strict chronological sorting (newest first)
  displayDate: string;
  headline: string;
  excerpt: string;
  readTime: string;
  sourceLabel: string;
  featured?: boolean;
  fullContent: string;
}

/** Strictly chronological (newest first) company announcements. Not third-party press. */
export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 1,
    tag: 'Resource Note',
    isoDate: '2026-08-17',
    displayDate: '17 Aug 2026',
    headline: 'Internal Valuation Memo Prepared for Newcastle Claim (Inferred Only)',
    excerpt: 'An internal spot-price desk memo modeled hypothetical gross in-situ metal values across 10M feed tons. Inferred estimates are not mineable reserves.',
    readTime: '3 min read',
    sourceLabel: 'Company Announcement',
    fullContent:
      'SINGAPORE — An internal resource valuation memo dated 17 August 2026 modeled theoretical gross in-situ metal values for the Newcastle Claim using spot-price assumptions across 10,000,000 feed tons. Important caveat: gross in-situ value ignores recovery losses, mining costs, capital expenditure, permitting, and smelting discounts, and does NOT represent proven or probable mineral reserves under SEC S-K 1300 or NI 43-101 standards. Investors should rely on independently verified technical reports rather than gross in-situ estimates.',
  },
  {
    id: 2,
    tag: 'Whitepaper',
    isoDate: '2026-08-10',
    displayDate: 'Aug 2026',
    headline: 'BKG Whitepaper v2.1 Executive Summary Published',
    excerpt: 'Summary outlines the 4.0B fixed supply cap, 0.0197g target gold entitlement per token, pre-production vs post-pour lifecycle, and planned custody partners.',
    readTime: '4 min read',
    sourceLabel: 'Company Announcement',
    featured: true,
    fullContent:
      'SINGAPORE — Bober Khan Wealth Holdings Pte. Ltd. (UEN 202430326M) has published the 3-page executive summary PDF of Whitepaper v2.1. The summary defines the two-phase BKG structure: (1) a pre-production forward claim offered during early rounds at $1.00, and (2) a post-pour gold-backed phase targeting 0.0197g of physical gold per token once verified bullion is deposited with third-party custodians. Smart contract security audits and full counsel-reviewed documentation remain scheduled prior to public launch (targeted Q3 2027).',
  },
  {
    id: 3,
    tag: 'Patent & IP',
    isoDate: '2026-08-05',
    displayDate: 'Aug 2026',
    headline: 'Patent Applications Submitted to USPTO & IPOS (Pending Examination)',
    excerpt: 'Applications cover the integrated dry-separation, cyanide-free extraction, tailings concrete, and on-chain reporting workflow. Examination is pending.',
    readTime: '3 min read',
    sourceLabel: 'Company Announcement',
    fullContent:
      'SINGAPORE & NEVADA — Bober Khan Wealth Holdings and BKW Tech submitted utility patent applications covering the combined dry magnetic separation, cyanide-free electrochemical recovery, tailings immobilization, and digital-twin reporting architecture. Patent applications remain pending examination; filing does not guarantee grant of patent rights.',
  },
  {
    id: 4,
    tag: 'Operations',
    isoDate: '2026-08-01',
    displayDate: 'Aug 2026',
    headline: 'Nevada Scaling Plan Targets 100 TPD Pilot Before Multi-Phase Expansion',
    excerpt: 'PSV Nevada plans to begin with small-scale surface pilot processing (100 TPD) before evaluating staged expansion up to a long-term 2,600 TPD design goal.',
    readTime: '3 min read',
    sourceLabel: 'Company Announcement',
    fullContent:
      'CARSON CITY, NEVADA — PSV Nevada Mining Corp. outlined a staged operational model beginning with surface pilot processing at the Vander site (initial target: 100 tonnes per day) prior to funding any staged expansion toward a long-term design goal of 2,600 tonnes per day. All throughput, revenue, EBITDA, and dividend projections referenced in earlier internal decks are illustrative forward-looking models — not historical results or guaranteed payouts.',
  },
  {
    id: 5,
    tag: 'Materials Testing',
    isoDate: '2026-07-15',
    displayDate: 'Jul 2026',
    headline: 'WAT Warsaw Laboratory Testing Summary for Sulbet Polymer Concrete',
    excerpt: 'Laboratory compressive testing reported 77 MPa strength on Sulbet samples designed to encapsulate mine tailings without water.',
    readTime: '2 min read',
    sourceLabel: 'Company Announcement',
    fullContent:
      'WARSAW, POLAND — Laboratory stress analysis conducted at the WAT Testing Institute reported 77 MPa compressive strength on Sulbet polymer-concrete test samples created to encapsulate mining tailings without added water. Commercial-scale regulatory approval and construction-market testing in Nevada will be required prior to commercial sales.',
  },
  {
    id: 6,
    tag: 'Corporate & JV',
    isoDate: '2025-04-12',
    displayDate: '12 Apr 2025',
    headline: 'Exclusive US Technology Licence Executed with PSV Nevada Mining Corp.',
    excerpt: 'Strategic framework agreement grants US operating rights to BKW Tech and NANO TECH electrochemical extraction processes for Nevada concessions.',
    readTime: '2 min read',
    sourceLabel: 'Company Announcement',
    fullContent:
      'SINGAPORE — BKW Tech Pte Ltd executed a Category A exclusive US licensing agreement with PSV Nevada Mining Corp. covering dry magnetic separation, electrochemical extraction, and tailings encapsulation technologies licensed from NANO TECH SP Z O O.',
  },
  {
    id: 7,
    tag: 'Geological Archive',
    isoDate: '2019-12-27',
    displayDate: '27 Dec 2019',
    headline: 'Technical Archive: Caneca Claim NI 43-101 Report (Tamaulipas, Mexico)',
    excerpt: 'Independent 2019 technical report covering a separate 60-hectare claim in Mexico — not the PSV Nevada site.',
    readTime: '4 min read',
    sourceLabel: 'Technical Archive',
    fullContent:
      'VICTORIA, MEXICO — Mexplore Minerals (Fernando Jiménez G., QP) completed a 2019 NI 43-101 technical report for the Caneca Claim (#221621, 60 hectares, Tamaulipas, Mexico), reporting 259,389 oz Au Measured, 514,277 oz Au Indicated, and 1,197,849 oz Au Inferred, alongside silver, zinc, and lead mineralization. IMPORTANT DISTINCTION: Caneca is a separate pipeline asset in Mexico — it is NOT the PSV Nevada project in the United States, and mineral resources are not mineral reserves until economic viability is demonstrated.',
  },
];

/** Plain-English glossary for technical terms used across the site (S4). */
export const GLOSSARY: { term: string; definition: string }[] = [
  { term: 'Forward claim', definition: 'A pre-paid right to future gold output. Before first production, a token represents a claim on future supply — not bullion sitting in a vault today.' },
  { term: 'Cyanide-free extraction (PCE)', definition: 'Potential-Controlled Electrolysis — using electricity and gentler reagents (thiourea/glycine) instead of toxic sodium cyanide to pull gold from ore.' },
  { term: 'Dry separation (EDMSU)', definition: 'A spinning magnetic separator that concentrates ore using zero water instead of wet slurries.' },
  { term: 'Tailings concrete (Sulbet)', definition: 'A polymer concrete formula designed to lock leftover crushed rock (tailings) into solid building blocks instead of storing toxic sludge behind a dam.' },
  { term: 'Mudarabah (Shariah profit-share)', definition: 'An Islamic partnership model where investors provide capital and operators manage production; any net profit is shared by agreed ratio instead of charging interest.' },
  { term: 'TGE (Token Generation Event)', definition: 'The public launch date when tokens are first created, distributed, and unlocked according to each round’s vesting schedule.' },
  { term: 'Cliff & linear vesting', definition: 'A waiting period (“cliff”) before locked tokens begin unlocking gradually each month (“linear vesting”).' },
  { term: 'NI 43-101 / MRE', definition: 'Canadian geological reporting standard (NI 43-101) for a Mineral Resource Estimate (MRE). Measured, Indicated, and Inferred describe decreasing levels of drilling confidence — none guarantee profitable mining.' },
];
