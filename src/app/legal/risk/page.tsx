import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import { CUSTODY, SITE, TOKEN } from '@/lib/data/siteTruth';
import styles from '../terms/legal.module.css';

export const metadata: Metadata = {
  title: 'Risk Disclosure',
  description: `Comprehensive Risk Disclosure for ${SITE.brandName} (${SITE.shortName}) pre-production gold forward claims and mining execution risks.`,
};

export default function RiskPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className="container">
          <div className={styles.layout}>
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

            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">MANDATORY DISCLOSURES</p>
                <h1>Risk <span className="text-gold">Disclosure</span></h1>
                <p className={styles.updated}>Version 3.0 · Updated {SITE.legalVersionDate}</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>1. Total Loss & Pre-Production Forward-Claim Risk</h2>
                  <p>
                    Buying a pre-production token carries a <strong>high risk of partial or total loss of capital</strong>. As of {SITE.dataAsOf}, {SITE.shortName}{' '}
                    tokens offered in the Seed Round represent a <strong>forward claim on future gold output</strong> — NOT audited gold bars currently stored in a
                    vault. That is why the stated {`$${TOKEN.seedPriceUSD.toFixed(2)}`} entry price sits below the spot-market value of {TOKEN.goldGramsPerToken}g of gold.
                    Full 1:1 physical gold backing activates only if and when the Nevada operation achieves verified gold production and deposits bullion into custody.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Mining, Permitting, Geological & Technology Scaling Risk</h2>
                  <p>
                    Commercial mining involves substantial technical, permitting, environmental, financing, and operational hazards. Laboratory and pilot tests
                    (including KGHM 2013, ENAMI 2020, and WAT concrete testing) do not guarantee equivalent recovery rates, operating costs, or profitability at
                    commercial scale in Nevada. Delays in equipment delivery, regulatory approvals, or capital raises could delay or prevent first gold pour.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. Mineral Resource Estimates Are Not Reserves</h2>
                  <p>
                    Internal gross in-situ valuation memos (such as the August 2026 Newcastle desk note) ignore extraction costs, recovery losses, taxes, and
                    smelting terms and must <strong>not</strong> be treated as mineral reserves or guaranteed value. Separately, the 2019 NI 43-101 technical report
                    referenced in the Vault covers the <strong>Caneca Claim in Tamaulipas, Mexico</strong> — a separate pipeline asset, not the PSV Nevada site.
                    Even Measured, Indicated, and Inferred resources do not guarantee economic viability.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. No Guaranteed Yield, Dividends, or Price Appreciation</h2>
                  <p>
                    All operational profit-share figures (including Mudarabah ranges of 1–25%), revenue/EBITDA models, and historical deck dividend percentages
                    are illustrative, forward-looking estimates only. There is no guarantee that any profit share, cash dividend, token appreciation, or exchange
                    listing price will ever materialize. Gold spot prices (XAU/USD) fluctuate continuously and can decline substantially.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>5. Regulatory & Securities Law Risk</h2>
                  <p>
                    The regulatory classification of tokenized commodity claims and profit-sharing tokens varies across countries and continues to evolve.
                    Authorities may classify {SITE.shortName} as a security, derivative, or collective investment scheme, restricting transfers, secondary market
                    listings, or redemptions. Final offering documents require review by securities counsel in each target jurisdiction.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>6. Third-Party Custody & Counterparty Risk</h2>
                  <p>
                    {CUSTODY.disclosure} Even when physical bullion is stored with insured third-party custodians, holders remain exposed to counterparty insolvency,
                    insurance exclusions, operational error, or sovereign/legal restrictions affecting bullion transport or release.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>7. Smart Contract, Audit & Liquidity Risk</h2>
                  <p>
                    {TOKEN.auditStatus}. {TOKEN.contractStatus}. Blockchain transactions are irreversible and exposed to smart-contract bugs, bridge failures,
                    oracle errors, phishing, and private-key loss. Pre-sale allocations carry vesting cliffs and lockups; there may be no liquid secondary market
                    for {SITE.shortName} tokens, and you should not commit funds you cannot afford to lose or keep locked for several years.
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
