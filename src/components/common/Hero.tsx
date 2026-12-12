import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';
import styles from './Hero.module.css';

interface HeroProps {
  image: string;
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** Buttons under the lead paragraph. */
  actions?: ReactNode;
  /** Optional right-hand column (stats, highlights). */
  aside?: ReactNode;
  /**
   * `home` taller, bottom-aligned landing hero · `page` standard inner page ·
   * `tall` larger inner page · `split` short title with the lead beside it ·
   * `banner` page-size title with the lead beside it, bottom-aligned (Projects).
   */
  variant?: 'home' | 'page' | 'tall' | 'split' | 'banner';
  /** Background position for the photo, when the subject is off-centre. */
  imagePosition?: string;
  /** Extra content between the lead and the actions (e.g. a HeroNote). */
  children?: ReactNode;
  /** Wider title (720px) and lead (580px) measures, used by the About and Agrivoltaics heroes. */
  wide?: boolean;
  /** Parent page link and current page name, shown above the eyebrow. */
  breadcrumb?: { label: string; to: string; current: string };
}

/** Highlighted intro block with an orange rule, used in place of a plain lead. */
export function HeroNote({ lead, points }: { lead: ReactNode; points: ReactNode[] }) {
  return (
    <div className={styles.note}>
      <p className={styles.noteLead}>{lead}</p>
      {points.map((point, i) => (
        <p key={i} className={styles.notePoint}>
          {point}
        </p>
      ))}
    </div>
  );
}

/** Full-bleed photo hero with the design's green gradient overlays. */
export function Hero({
  image,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  variant = 'page',
  imagePosition,
  children,
  breadcrumb,
  wide,
}: HeroProps) {
  const leadBeside = variant === 'split' || variant === 'banner';
  return (
    <section className={styles.hero}>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className={styles.image}
        decoding="async"
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
      />
      <div aria-hidden="true" className={styles.shadeSide} />
      <div aria-hidden="true" className={styles.shadeVertical} />
      <div className={cn(styles.inner, styles[variant], wide && styles.wide)}>
        <div className={styles.row}>
          <div className={styles.content}>
            {breadcrumb && (
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link to={breadcrumb.to}>{breadcrumb.label}</Link>
                <span aria-hidden="true">›</span>
                <span aria-current="page" className={styles.breadcrumbCurrent}>
                  {breadcrumb.current}
                </span>
              </nav>
            )}
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1 className={styles.title}>{title}</h1>
            {lead && !leadBeside && <p className={styles.lead}>{lead}</p>}
            {children}
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
          {lead && leadBeside && <p className={cn(styles.lead, styles.splitLead)}>{lead}</p>}
          {aside}
        </div>
      </div>
    </section>
  );
}
