import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '@/assets/images/brand/logo.webp';
import { ButtonLink } from '@/components/ui/Button';
import { PRIMARY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { NavKey } from '@/types';
import { cn } from '@/utils/cn';
import styles from './Header.module.css';

const SECTION_BY_PATH: Record<string, NavKey> = {
  [ROUTES.buy]: 'buy',
  [ROUTES.sell]: 'sell',
  [ROUTES.solar]: 'solar',
  [ROUTES.agrivoltaics]: 'solar',
  [ROUTES.industrialSolar]: 'solar',
  [ROUTES.officeSolar]: 'solar',
  [ROUTES.landSolar]: 'solar',
  [ROUTES.battery]: 'battery',
  [ROUTES.carbon]: 'carbon',
  [ROUTES.projects]: 'projects',
};

function activeSection(pathname: string): NavKey | undefined {
  if (pathname.startsWith(`${ROUTES.projects}/`)) return 'projects';
  return SECTION_BY_PATH[pathname];
}

export function Header() {
  const { pathname } = useLocation();
  const isWide = useMediaQuery('(min-width: 1200px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const active = activeSection(pathname);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close the mobile menu on navigation and when the full nav takes over.
  useEffect(closeMenu, [pathname, isWide, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link to={ROUTES.home} aria-label="Marvel Green Energy — Home" className={styles.logo}>
          <img src={logo} alt="Marvel Green Energy" width={121} height={50} />
        </Link>

        <div className={styles.desktop}>
          <nav aria-label="Primary" className={styles.nav}>
            {PRIMARY_NAV.map((item) => {
              const isActive = item.key === active;
              return item.to ? (
                <Link key={item.key} to={item.to} aria-current={isActive ? 'page' : undefined} className={styles.navLink}>
                  {item.label}
                  {isActive && <span aria-hidden="true" className={styles.underline} />}
                </Link>
              ) : (
                <button key={item.key} type="button" className={cn(styles.navLink, styles.navButton)}>
                  {item.label}
                </button>
              );
            })}
          </nav>
          <ButtonLink to={ROUTES.contact} size="sm">
            Contact Us
          </ButtonLink>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <nav aria-label="Mobile" className={styles.mobileNav}>
            {PRIMARY_NAV.map((item) => {
              const isActive = item.key === active;
              return item.to ? (
                <Link key={item.key} to={item.to} aria-current={isActive ? 'page' : undefined} className={styles.mobileLink}>
                  {item.label}
                  {isActive && <span aria-hidden="true" className={styles.activeDot} />}
                </Link>
              ) : (
                <button key={item.key} type="button" className={cn(styles.mobileLink, styles.navButton)}>
                  {item.label}
                </button>
              );
            })}
            <ButtonLink to={ROUTES.contact} fullWidth className={styles.mobileCta}>
              Contact Us
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
