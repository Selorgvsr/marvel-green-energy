import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { CardGrid } from './CardGrid';
import styles from './NumberedList.module.css';

export interface NumberedItem {
  title: ReactNode;
  text: ReactNode;
}

interface NumberedListProps {
  items: NumberedItem[];
  /** Optional small heading above the list, e.g. "How it works". */
  heading?: ReactNode;
  min?: number;
  gap?: number;
  /** `lg` uses the larger 21–22px step titles. */
  size?: 'md' | 'lg';
  /** Heading level of each step title. */
  titleAs?: 'h3' | 'h4';
}

/** Ordered list of short steps, each with a mono number and a heavy top rule. */
export function NumberedList({ items, heading, min = 220, gap = 28, size = 'md', titleAs = 'h4' }: NumberedListProps) {
  const Title = titleAs;
  const list = (
    <CardGrid as="ol" min={min} gap={gap}>
      {items.map((item, i) => (
        <li key={i} className={cn(styles.item, size === 'lg' && styles.lg)}>
          <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
          <Title className={styles.title}>{item.title}</Title>
          <p className={styles.text}>{item.text}</p>
        </li>
      ))}
    </CardGrid>
  );
  if (!heading) return list;
  return (
    <div className={styles.group}>
      <h3 className={styles.heading}>{heading}</h3>
      {list}
    </div>
  );
}
