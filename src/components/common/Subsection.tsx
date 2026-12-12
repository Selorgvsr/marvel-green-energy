import type { ReactNode } from 'react';
import styles from './Subsection.module.css';

interface SubsectionProps {
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}

/** A titled group inside a section (h3 + optional intro, then content). */
export function Subsection({ title, intro, children }: SubsectionProps) {
  return (
    <div className={styles.group}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {children}
    </div>
  );
}
