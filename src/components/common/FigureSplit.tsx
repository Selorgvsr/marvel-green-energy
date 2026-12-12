import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './FigureSplit.module.css';

type FigureSplitProps = {
  children: ReactNode;
  /** Short photo credit shown on the image. */
  credit?: string;
  /** Put the figure on the right on wide screens. */
  reverse?: boolean;
  /** Sits over the figure on wide screens and below it on small screens. */
  overlay?: ReactNode;
} & ({ image: string; alt: string; media?: never } | { media: ReactNode; image?: never; alt?: never });

/** Figure (photo or illustration) on one side, copy on the other; stacks on narrow screens. */
export function FigureSplit({ image, alt, media, credit, children, reverse, overlay }: FigureSplitProps) {
  return (
    <div className={cn(styles.row, reverse && styles.reverse)}>
      <div className={styles.media}>
        <figure className={styles.figure}>
          {media ?? <img src={image} alt={alt} loading="lazy" decoding="async" />}
          {credit && <figcaption className={styles.credit}>{credit}</figcaption>}
        </figure>
        {overlay}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
