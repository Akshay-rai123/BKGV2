'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import brandLogoDark from '@/assets/bkg-logo-horizontal.png';
import brandLogoLight from '@/assets/bkg-logo-horizontal-light.png';
import ThemeToggle from '@/components/atoms/ThemeToggle/ThemeToggle';
import { useAuthStore } from '@/lib/store/authStore';
import styles from './Nav.module.css';

const BASE_NAV_LINKS = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/gold-assets', label: 'The mine' },
  { href: '/certifications', label: 'Proof' },
  { href: '/team', label: 'Team' },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  const navLinks = isAuthenticated
    ? [{ href: '/dashboard', label: 'Dashboard' }, ...BASE_NAV_LINKS]
    : BASE_NAV_LINKS;

  const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : 'U';

  return (
    <>
      <header
        className={`${styles.navHeader} ${scrolled ? styles.scrolled : ''}`}
        aria-label="Main Navigation"
      >
        <div className={styles.container}>
          <div className={styles.glassBar}>
            {/* Logo */}
            <Link href="/" className={styles.logo} aria-label="Bober Khan Gold Home">
              <Image
                src={brandLogoDark}
                alt="Bober Khan Gold"
                className={`${styles.logoImg} ${styles.logoDark}`}
                fetchPriority="high"
              />
              <Image
                src={brandLogoLight}
                alt="Bober Khan Gold"
                className={`${styles.logoImg} ${styles.logoLight}`}
                fetchPriority="high"
              />
              <div className={styles.logoMeta}>
                <span className={styles.logoStatus}>
                  <span className={styles.statusDot} />
                  SEED OPEN
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className={styles.desktopNav} aria-label="Primary Navigation">
              <ul className={styles.linkList} role="list">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                      >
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

              {isAuthenticated ? (
                <>
                  {/* Holdings Pill Badge */}
                  <Link
                    href="/dashboard"
                    className={styles.holdingsBadge}
                    id="nav-holdings-badge"
                    title="View your portfolio and gold holdings"
                  >
                    <span>🪙</span>
                    <span>{user?.holdingsBKG ? user.holdingsBKG.toLocaleString() : '75,000'} BKGT</span>
                  </Link>

                  {/* User Profile Button & Dropdown */}
                  <div className={styles.userDropdownWrap} ref={dropdownRef}>
                    <button
                      type="button"
                      className={styles.userBtn}
                      onClick={() => setUserMenuOpen((prev) => !prev)}
                      id="nav-user-profile-btn"
                      aria-expanded={userMenuOpen}
                    >
                      <div className={styles.avatar}>{initials}</div>
                      <span className={styles.userName}>{user?.name || 'Investor'}</span>
                      <span style={{ fontSize: 9 }}>▾</span>
                    </button>

                    {userMenuOpen && (
                      <div className={styles.dropdownMenu}>
                        <div className={styles.dropdownHeader}>
                          <span className={styles.dropdownTitle}>{user?.name}</span>
                          <span className={styles.dropdownEmail}>{user?.email}</span>
                        </div>

                        <Link
                          href="/dashboard"
                          className={styles.dropdownLink}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <span>📊 Investor Dashboard</span>
                          <span>→</span>
                        </Link>

                        <Link
                          href="/presale"
                          className={styles.dropdownLink}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <span>🪙 Buy BKGT Tokens</span>
                          <span>→</span>
                        </Link>

                        <Link
                          href="/documents"
                          className={styles.dropdownLink}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <span>📑 Custodial Vault</span>
                          <span>→</span>
                        </Link>

                        <button
                          type="button"
                          className={styles.dropdownLogout}
                          onClick={() => {
                            logout();
                            setUserMenuOpen(false);
                          }}
                          id="nav-logout-btn"
                        >
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className={`btn btn-ghost btn-sm ${styles.loginBtn}`}
                    id="nav-login-btn"
                  >
                    Login
                  </Link>
                  <Link
                    href="/presale"
                    className={`btn btn-primary btn-sm ${styles.presaleBtn}`}
                    id="nav-buy-btn"
                  >
                    Buy
                  </Link>
                </>
              )}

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
              src={brandLogoDark}
              alt="Bober Khan Gold"
              className={`${styles.mobileLogoImg} ${styles.logoDark}`}
            />
            <Image
              src={brandLogoLight}
              alt="Bober Khan Gold"
              className={`${styles.mobileLogoImg} ${styles.logoLight}`}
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

          {/* If authenticated in mobile drawer */}
          {isAuthenticated && user && (
            <div className={styles.mobileUserCard}>
              <div className={styles.mobileUserName}>{user.name}</div>
              <div className={styles.mobileUserHoldings}>
                Holding: {user.holdingsBKG?.toLocaleString()} BKGT ({user.goldGrams}g Gold)
              </div>
            </div>
          )}

          <ul className={styles.mobileList} role="list">
            {navLinks.map((link, idx) => {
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
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                  style={{ width: '100%' }}
                >
                  My Dashboard & Holdings
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  style={{ width: '100%', borderColor: 'rgba(239, 68, 68, 0.4)', color: '#F87171' }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="btn btn-outline"
                  onClick={() => setMenuOpen(false)}
                  style={{ width: '100%' }}
                  id="mobile-login-btn"
                >
                  Login
                </Link>
                <Link
                  href="/presale"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                  style={{ width: '100%' }}
                  id="mobile-buy-btn"
                >
                  Buy BKG
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
