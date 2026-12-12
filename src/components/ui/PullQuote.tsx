import type { ReactNode } from 'react';
import styles from './PullQuote.module.css';

/** Large quotation with an orange rule. */
export function PullQuote({ children }: { children: ReactNode }) {
  return <blockquote className={styles.quote}>{children}</blockquote>;
}
