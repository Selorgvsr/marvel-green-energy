import type { ReactNode } from 'react';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { cn } from '@/utils/cn';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  /** Paragraph under the heading, inside the title block. */
  intro?: ReactNode;
  /** Paragraph placed beside the title block on wide screens. */
  aside?: ReactNode;
  /** Link or button placed beside the title block (e.g. "All projects ›"). */
  action?: ReactNode;
  titleId?: string;
  as?: 'h1' | 'h2';
  /**
   * Keep the title at its natural width (up to this many px) instead of shrinking to share
   * the row, so the aside or action wraps below it on narrower screens, as some design blocks do.
   */
  fitTitle?: number;
  className?: string;
}

export function SectionHeader({ title, eyebrow, intro, aside, action, titleId, as = 'h2', fitTitle, className }: SectionHeaderProps) {
  return (
    <div className={cn(styles.row, className)}>
      <div
        className={cn(styles.titleBlock, fitTitle !== undefined && styles.fit)}
        style={fitTitle !== undefined ? { maxWidth: fitTitle } : undefined}
      >
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading as={as} id={titleId}>
          {title}
        </Heading>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {aside && <p className={styles.aside}>{aside}</p>}
      {action}
    </div>
  );
}
