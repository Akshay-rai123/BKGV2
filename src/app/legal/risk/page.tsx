import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import styles from '../terms/legal.module.css';

export const metadata: Metadata = {
  title: 'Risk Disclosure',
  description: 'BKG Platform Comprehensive Risk Disclosure and Institutional Considerations.',
};

export default function RiskPage() {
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
                  <Link href="/legal/privacy" className={styles.sidebarLink}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/legal/risk" className={`${styles.sidebarLink} ${styles.sidebarActive}`}>
                    Risk Disclosure
                  </Link>
                </li>
              </ul>
            </aside>

            {/* Content */}
            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">// MANDATORY DISCLOSURES</p>
                <h1>Risk <span className="text-gold">Disclosure</span></h1>
                <p className={styles.updated}>Version 2.3 · Effective August 2025</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>1. Commodity Market Volatility</h2>
                  <p>
                    The value of BKG is pegged to physical gold reserves. Spot gold prices (XAU/USD) fluctuate based on
                    macroeconomic conditions, inflation rates, interest rates, currency fluctuations, and geopolitical events.
                    BKG does not guarantee price appreciation.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Physical Mining & Operational Risks</h2>
                  <p>
                    While PSV Nevada Mining Corp. holds commercial extraction rights and verified reserves across the Vander and Lincoln 1 mine sites in Nevada (alongside the BKW global pipeline), mineral extraction is subject to geological parameters, equipment scaling, weather, and permitting timelines.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. Blockchain & Smart Contract Risks</h2>
                  <p>
                    Digital assets exist on decentralized networks. Smart contracts, while audited by CertiK with 0 critical findings,
                    carry inherent risks including network forks, validator congestion, gas fee surges, and cryptographic vulnerabilities.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. Custody & Vault Security</h2>
                  <p>
                    Physical gold bullion is held in insured, regulated third-party vaults. While insured against theft and casualty,
                    force majeure events, civil unrest, or sovereign asset nationalization represent structural risks.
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
