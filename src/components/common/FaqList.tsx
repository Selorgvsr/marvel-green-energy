import type { FaqItem } from '@/types';
import { cn } from '@/utils/cn';
import styles from './FaqList.module.css';

interface FaqListProps {
  items: FaqItem[];
  /** `strong` uses the darker #D6DFD9 rule between questions (Contact and category pages). */
  divider?: 'light' | 'strong';
}

/** Disclosure list built on native <details>, so it works without JavaScript. */
export function FaqList({ items, divider = 'light' }: FaqListProps) {
  return (
    <div className={cn(styles.list, divider === 'strong' && styles.strong)}>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.summary}>
            {item.question}
            <span aria-hidden="true" className={styles.toggle}>
              +
            </span>
          </summary>
          <div className={styles.answer}>{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
