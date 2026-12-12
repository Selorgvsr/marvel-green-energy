import { Link } from 'react-router-dom';
import logo from '@/assets/images/brand/logo.webp';
import { COMPANY } from '@/constants/contact';
import { FOOTER_COMPANY, FOOTER_EXPLORE } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import type { LinkItem } from '@/types';
import styles from './Footer.module.css';

function LinkColumn({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <nav aria-label={title} className={styles.column}>
      <span className={styles.label}>{title}</span>
      {links.map((link) => (
        <Link key={link.label} to={link.to} className={styles.link}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link to={ROUTES.home} aria-label="Marvel Green Energy — Home" className={styles.logo}>
            <img src={logo} alt="Marvel Green Energy" width={141} height={58} loading="lazy" />
          </Link>
          <p className={styles.tagline}>Engineering the infrastructure of clean, reliable energy.</p>
          <p className={styles.services}>Buy &amp; Sell · Solar, Wind &amp; Bioenergy</p>
        </div>

        <LinkColumn title="Explore" links={FOOTER_EXPLORE} />
        <LinkColumn title="Company" links={FOOTER_COMPANY} />

        <div className={styles.column}>
          <span className={styles.label}>Contact</span>
          <a href={COMPANY.mapUrl} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.address}`}>
            {COMPANY.legalName}
            <br />
            {COMPANY.addressLines[0]}
            <br />
            {COMPANY.addressLines[1]}
          </a>
          {COMPANY.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className={styles.link}>
              {phone.display}
            </a>
          ))}
          <a href={`mailto:${COMPANY.emails.support}`} className={styles.link}>
            {COMPANY.emails.support}
          </a>
          <a href={`mailto:${COMPANY.emails.director}`} className={styles.link}>
            {COMPANY.emails.director}
          </a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.copyright}>© 2026 Marvel Green Energy. All rights reserved.</p>
      </div>
    </footer>
  );
}
