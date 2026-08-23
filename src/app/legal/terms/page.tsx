import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import styles from './legal.module.css';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'BKG Platform Terms of Service, user agreements, and governance protocols.',
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          <div className={styles.layout}>
            {/* Sidebar Navigation */}
            <aside className={styles.sidebar}>
              <p className={styles.sidebarTitle}>Legal Suite</p>
              <ul className={styles.sidebarList}>
                <li>
                  <Link href="/legal/terms" className={`${styles.sidebarLink} ${styles.sidebarActive}`}>
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/legal/privacy" className={styles.sidebarLink}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/legal/risk" className={styles.sidebarLink}>
                    Risk Disclosure
                  </Link>
                </li>
              </ul>
            </aside>

            {/* Main Content */}
            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">// LEGAL GOVERNANCE</p>
                <h1>Terms of <span className="text-gold">Service</span></h1>
                <p className={styles.updated}>Version 2.4 · Effective August 2025</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>1. Acceptance of Terms & Governance</h2>
                  <p>
                    By accessing or interacting with the BKG Platform, its smart contracts, or holding the BKG digital asset
                    (collectively, the "Platform"), you unequivocally agree to be bound by these Terms of Service.
                    If you do not agree to these terms in their entirety, you are strictly prohibited from using the Platform.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Eligibility & Restricted Jurisdictions</h2>
                  <p>
                    You must be of legal age (at least 18 years old or legal majority in your territory) and fully authorized
                    under the laws of your residence to engage with blockchain-native hard commodity assets.
                    BKG strictly restricts usage to residents or citizens of sanctioned territories (including OFAC and EU sanctions lists).
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. Nature of BKG & Gold Backing Claims</h2>
                  <p>
                    BKG represents an immutable, fractional claim on physical, vaulted gold bullion certified by independent
                    third-party assayers (Bureau Veritas and SGS Group). BKG does not confer equity ownership in the underlying
                    mining entities. All redemptions into physical bullion are subject to institutional minimum lot sizes,
                    vault logistics, and strict AML/KYC verification.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. Smart Contract Risks & Protocol Updates</h2>
                  <p>
                    While smart contracts have been formally verified by CertiK with zero critical vulnerabilities,
                    blockchain protocols inherently carry technological risks. BKG maintains multi-signature governance
                    to execute protocol upgrades, proof-of-reserve oracle synchronizations, and security mitigations.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>5. Limitation of Liability</h2>
                  <p>
                    To the maximum extent permitted under applicable law, Bober Khan Wealth Holdings Pte. Ltd., BKW Tech Pte Ltd, PSV Nevada Mining Corp., their directors, and affiliated technology licensors shall not be liable for any indirect, incidental, punitive, or consequential damages arising from blockchain network latency, gas volatility, or unauthorized private key compromise.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>6. Governing Law & Corporate Entity</h2>
                  <p>
                    These Terms shall be governed by and construed in accordance with the substantive laws of Singapore and the State of Delaware (USA) regarding US concession operations and commercial agreements.
                  </p>
                  <p>
                    The Platform is operated by <strong>BOBER KHAN WEALTH HOLDINGS PTE. LTD.</strong> (UEN: <code>202430326M</code>), an Exempt Private Company incorporated under the Accounting and Corporate Regulatory Authority (ACRA) of Singapore, having its registered office at <strong>Thong Chai Building, 50 Chin Swee Road #09-004, Singapore 169874</strong>.
                  </p>
                </section>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
