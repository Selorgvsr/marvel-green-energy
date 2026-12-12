import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Lists.module.css';

interface BulletListProps {
  items: ReactNode[];
  /** `strong` dark text (default), `muted` body text, `onDark` for dark bands. */
  tone?: 'strong' | 'muted' | 'onDark';
  size?: 15 | 16;
  gap?: 10 | 12;
  /** Small orange dot (default) or an amber check badge. */
  marker?: 'dot' | 'check';
  className?: string;
}

function CheckMarker() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className={styles.check}>
      <circle cx="10" cy="10" r="10" fill="#FFE6C4" />
      <path d="M6 10.4l2.6 2.6L14.2 7.4" fill="none" stroke="#A85800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** List with small orange dot (or check) markers. */
export function BulletList({ items, tone = 'strong', size = 16, gap = 10, marker = 'dot', className }: BulletListProps) {
  return (
    <ul className={cn(styles.bullets, styles[tone], size === 15 && styles.small, gap === 12 && styles.gap12, className)}>
      {items.map((item, i) => (
        <li key={i} className={styles.bullet}>
          {marker === 'check' ? <CheckMarker /> : <span aria-hidden="true" className={styles.dot} />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Wrapping row of rounded tags. Background follows the panel it sits in. */
export function PillList({ items }: { items: string[] }) {
  return (
    <ul className={styles.pills}>
      {items.map((item) => (
        <li key={item} className={styles.pill}>
          {item}
        </li>
      ))}
    </ul>
  );
}

interface InfoPanelProps {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Rounded panel with a small mono caption, e.g. "Best for" / "What you get". */
export function InfoPanel({ title, children, className }: InfoPanelProps) {
  return (
    <div className={cn(styles.panel, className)}>
      <h4 className={styles.panelTitle}>{title}</h4>
      {children}
    </div>
  );
}

/** Lays InfoPanels side by side, wrapping on narrow screens. */
export function PanelRow({ children }: { children: ReactNode }) {
  return <div className={styles.panelRow}>{children}</div>;
}
