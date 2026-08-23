'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import brandLogo from '@/assets/bkg-logo.png';
import ThemeToggle from '@/components/atoms/ThemeToggle/ThemeToggle';
import styles from './Nav.module.css';

const NAV_LINKS = [
  { href: '/presale', label: 'Pre-Sale', live: true },
  { href: '/gold-assets', label: 'Concessions' },
  { href: '/tokenomics', label: 'Tokenomics' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/team', label: 'Leadership' },
  { href: '/certifications', label: 'Compliance' },
  { href: '/documents', label: 'Vault' },
  { href: '/news', label: 'News' },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change or screen resize
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  return (
    <>
      <header
        className={`${styles.navHeader} ${scrolled ? styles.scrolled : ''}`}
        aria-label="Main Navigation"
      >
        <div className={styles.container}>
          <div className={styles.glassBar}>
            {/* Logo */}
            <Link href="/" className={styles.logo} aria-label="BKG Home">
              <Image
                src={brandLogo}
                alt="BKG Sovereign Gold"
                height={36}
                className={styles.logoImg}
                priority
              />
              <div className={styles.logoMeta}>
                <span className={styles.logoStatus}>
                  <span className={styles.statusDot} />
                  100% BACKED
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className={styles.desktopNav} aria-label="Primary Navigation">
              <ul className={styles.linkList} role="list">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''} ${link.live ? styles.liveLink : ''}`}
                      >
                        {link.live && <span className={styles.liveDot} aria-hidden="true" />}
                        {link.label}
                        {isActive && <span className={styles.activePill} aria-hidden="true" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Action CTAs */}
            <div className={styles.actions}>
              <ThemeToggle />
              <Link href="/presale" className={`btn btn-primary btn-sm ${styles.presaleBtn}`}>
                Pre-Sale Live
              </Link>
              <Link href="/dashboard" className={`btn btn-ghost btn-sm ${styles.desktopOnlyBtn}`}>
                Dashboard
              </Link>

              {/* Mobile Hamburger Button */}
              <button
                className={styles.hamburger}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Toggle navigation menu"
              >
                <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
                <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
                <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileBackdrop} onClick={() => setMenuOpen(false)} />
        <div className={styles.mobileContent}>
          <div className={styles.mobileHeader}>
            <Image
              src={brandLogo}
              alt="BKG Sovereign Gold"
              width={112}
              height={35}
              className={styles.logoImg}
            />
            <div className={styles.mobileHeaderRight}>
              <ThemeToggle />
              <button
                className={styles.mobileClose}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
          </div>

          <ul className={styles.mobileList} role="list">
            {NAV_LINKS.map((link, idx) => {
              const isActive = pathname === link.href;
              return (
                <li
                  key={link.href}
                  style={{
                    animationDelay: `${idx * 40}ms`,
                  }}
                >
                  <Link
                    href={link.href}
                    className={`${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span className={styles.mobileArrow}>→</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.mobileCtas}>
            <Link
              href="/dashboard"
              className="btn btn-outline"
              onClick={() => setMenuOpen(false)}
              style={{ width: '100%' }}
            >
              Investor Dashboard
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-primary"
              onClick={() => setMenuOpen(false)}
              style={{ width: '100%' }}
            >
              Connect Wallet
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
