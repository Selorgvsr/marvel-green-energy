import { useMemo } from 'react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import styles from './AnchorNav.module.css';

export interface AnchorItem {
  id: string;
  label: string;
}

interface AnchorNavProps {
  items: AnchorItem[];
  /** Show 01, 02… before each label. */
  numbered?: boolean;
}

/** Sticky "On this page" bar under the header that highlights the section in view. */
export function AnchorNav({ items, numbered = true }: AnchorNavProps) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const active = useScrollSpy(ids);

  return (
    <nav aria-label="On this page" className={styles.nav}>
      <div className={styles.track}>
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <a key={item.id} href={`#${item.id}`} className={styles.link} aria-current={isActive ? 'location' : undefined}>
              {numbered && <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>}
              {item.label}
              {isActive && <span aria-hidden="true" className={styles.underline} />}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
