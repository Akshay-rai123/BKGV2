import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import { CUSTODY, SITE, TOKEN } from '@/lib/data/siteTruth';
import styles from './legal.module.css';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Draft Terms of Service for ${SITE.brandName} (${SITE.shortName}), operated by ${SITE.entityName}. Subject to final securities counsel review.`,
};

export default function TermsPage() {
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

            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">LEGAL GOVERNANCE</p>
                <h1>Terms of <span className="text-gold">Service</span></h1>
                <p className={styles.updated}>Version 3.0 · Updated {SITE.legalVersionDate}</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>Important Review Notice</h2>
                  <p>
                    These draft Terms of Service reflect the current pre-production status of {SITE.brandName} ({SITE.shortName}) as of {SITE.dataAsOf}.
                    Final token-sale offering terms, jurisdictional exemptions, and binding purchaser agreements must be reviewed and approved by qualified
                    securities counsel prior to closing any binding offering. Nothing on {SITE.host} constitutes legal, tax, or investment advice.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>1. Acceptance of Terms</h2>
                  <p>
                    By accessing {SITE.host} or interacting with any associated software interfaces (collectively, the “Platform”), you agree to these Terms of Service.
                    If you do not agree, do not use the Platform or participate in any token allocation round.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Securities Status & No Public Offer</h2>
                  <p>
                    {SITE.shortName} tokens are not registered as securities under the United States Securities Act of 1933, the Singapore Securities and Futures Act,
                    EU MiCA, or any other national securities regime. Depending on your jurisdiction and the final structure approved by counsel, participation in
                    a pre-production token allocation may constitute an investment contract or regulated capital markets product. No offering is made to any person
                    in any jurisdiction where such offer or solicitation would be unlawful.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. Eligibility & Restricted Jurisdictions</h2>
                  <p>
                    You must be at least 18 years old (or legal majority in your jurisdiction), pass required Know Your Customer (KYC) and sanctions screening,
                    and meet applicable investor-eligibility standards. Participation is restricted for residents, citizens, or entities located in:
                  </p>
                  <p>
                    Sanctioned territories subject to OFAC, UN, EU, UK, or MAS sanctions (including Cuba, Iran, North Korea, Syria, Russia, Belarus, and the
                    Crimea/Donetsk/Luhansk regions), as well as any jurisdiction where participation requires registration or prospectus approval that {SITE.entityName}
                    has not obtained (including, pending counsel clearance, retail investors in the United States, Canada, the United Kingdom, and mainland China).
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. What a Buyer Receives Today vs. After Production</h2>
                  <p>
                    <strong>Pre-production phase (current, as of {SITE.dataAsOf}):</strong> Allocations purchased at {`$${TOKEN.seedPriceUSD.toFixed(2)}`} represent a
                    forward claim on future gold output subject to mining commissioning, permitting, financing, and vesting schedules — <strong>not</strong> physical
                    bullion currently held in a vault.
                  </p>
                  <p>
                    <strong>Post-pour phase (target Q2–Q3 2027):</strong> Only after verified gold is poured, assayed, and deposited with independent third-party
                    custodians does the target 1:1 physical bullion backing of <strong>{TOKEN.goldGramsPerToken}g per {TOKEN.ticker}</strong> activate.
                    Redemptions into physical bullion, once live, will be subject to minimum lot sizes, redemption/service fees, logistics, and AML/KYC checks.
                    {TOKEN.ticker} tokens do not confer equity shares or voting rights in {SITE.entityName} or PSV Nevada Mining Corp.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>5. Regulatory Role of Third-Party Custodians</h2>
                  <p>{CUSTODY.disclosure}</p>
                </section>

                <section className={styles.section}>
                  <h2>6. Smart Contract & Audit Status</h2>
                  <p>
                    {TOKEN.auditStatus}. {TOKEN.contractStatus} (<code>{TOKEN.contractAddress}</code>). Interacting with smart contracts carries irreversible
                    loss risks including software defects, oracle failures, private-key compromise, and blockchain network disruptions.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>7. Vesting, Refunds & Early Exit</h2>
                  <p>
                    Pre-sale token allocations are subject to the published round lockups and vesting cliffs starting at the Token Generation Event (TGE), currently
                    targeted for Q3 2027. Do not purchase tokens expecting immediate liquid trading or guaranteed early redemption terms until executed offering
                    documents confirm binding mechanics.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>8. Limitation of Liability & Governing Entity</h2>
                  <p>
                    To the maximum extent permitted by applicable law, {SITE.entityName}, BKW Tech Pte Ltd, PSV Nevada Mining Corp., and their officers shall not
                    be liable for indirect, incidental, consequential, or punitive damages arising from use of the Platform or market volatility.
                  </p>
                  <p>
                    Operated by <strong>{SITE.entityName}</strong> (UEN: <code>{SITE.uen}</code>), Exempt Private Company incorporated in Singapore under ACRA.
                    Registered office: <strong>{SITE.office}</strong>. Inquiries: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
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
