import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/organisms/Nav/Nav';
import Footer from '@/components/organisms/Footer/Footer';
import { SITE } from '@/lib/data/siteTruth';
import styles from '../terms/legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy and data handling standards for ${SITE.brandName} (${SITE.shortName}) under Singapore PDPA and international privacy principles.`,
};

export default function PrivacyPage() {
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

            <article className={styles.article}>
              <header className={styles.header}>
                <p className="section-label">DATA PROTECTION</p>
                <h1>Privacy <span className="text-gold">Policy</span></h1>
                <p className={styles.updated}>Version 3.0 · Updated {SITE.legalVersionDate}</p>
              </header>

              <div className={styles.body}>
                <section className={styles.section}>
                  <h2>1. Data Controller</h2>
                  <p>
                    <strong>{SITE.entityName}</strong> (UEN: <code>{SITE.uen}</code>), located at {SITE.office}, operates {SITE.host} and acts as the data
                    controller for personal information collected through this website. We aim to comply with Singapore’s Personal Data Protection Act (PDPA)
                    and applicable international data-protection standards.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>2. Information We Collect</h2>
                  <p>
                    Depending on how you use {SITE.host}, we may collect: (a) contact details you voluntarily submit (such as name and email address for updates
                    or account registration), (b) public blockchain wallet addresses connected to the site, (c) KYC/AML verification information submitted during
                    onboarding, and (d) standard technical logs necessary for security and site delivery (such as browser type and error diagnostics).
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>3. How We Use Information & Legal Basis</h2>
                  <p>
                    We process personal data to manage accounts and allocation records, conduct mandatory AML/KYC and sanctions screening, respond to inquiries,
                    send requested project updates, and protect the Platform from abuse or fraud. We do not sell personal data to third-party advertisers.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>4. Third-Party Processors & Retention</h2>
                  <p>
                    Where required to deliver services (for example, wallet RPC providers, hosting infrastructure, or third-party KYC/AML vendors), data is shared
                    only to the extent necessary under confidentiality and security terms. Compliance records may be retained for statutory AML retention periods
                    even after an account is closed.
                  </p>
                </section>

                <section className={styles.section}>
                  <h2>5. Security & Your Rights</h2>
                  <p>
                    Website traffic is protected with TLS encryption in transit. Note that public blockchain transactions are permanent and visible to anyone.
                    You may request access to, correction of, or deletion of your off-chain personal data (subject to legal retention obligations) by writing to{' '}
                    <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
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
