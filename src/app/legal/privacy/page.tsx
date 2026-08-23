import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import styles from '../terms/legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'BKG Platform Privacy Policy and Data Protection standards.',
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          <div className={styles.layout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <p className={styles.sidebarTitle}>Legal Suite</p>
              <ul className={styles.sidebarList}>
                <li>
                  <Link href="/legal/terms" className={styles.sidebarLink}>
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/legal/privacy" className={`${styles.sidebarLink} ${styles.sidebarActive}`}>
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

            {/* Content */}
            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">// DATA PROTECTION</p>
                <h1>Privacy <span className="text-gold">Policy</span></h1>
                <p className={styles.updated}>Version 2.1 · Effective August 2025</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>1. Commitment to User Privacy</h2>
                  <p>
                    <strong>BOBER KHAN WEALTH HOLDINGS PTE. LTD.</strong> (UEN: <code>202430326M</code>, Registered Office: Thong Chai Building, 50 Chin Swee Road #09-004, Singapore 169874) and BKW Tech Pte Ltd respect the privacy of our visitors, institutional partners, and token holders.
                    We adhere to Singapore Personal Data Protection Act (PDPA), international data minimization standards, and GDPR principles.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Information We Collect</h2>
                  <p>
                    We collect public blockchain wallet addresses when interacting with the Investor Dashboard,
                    and contact email addresses when users opt into quarterly assay audit notifications.
                    We do not track IP addresses or store unencrypted personal identification data.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. How We Use Collected Information</h2>
                  <p>
                    Data collected is used exclusively for executing cryptographic transactions, delivering requested audit notifications,
                    and satisfying mandatory DASP regulatory compliance obligations.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. Security & Cryptographic Storage</h2>
                  <p>
                    All communication is encrypted via TLS 1.3. Server infrastructure is ISO 27001 certified,
                    with hardware security modules (HSMs) protecting all administrative endpoints.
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
