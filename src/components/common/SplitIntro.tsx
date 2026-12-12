import type { ReactNode } from 'react';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { cn } from '@/utils/cn';
import styles from './SplitIntro.module.css';

interface SplitIntroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Paragraph(s) beside the title on wide screens, below it on narrow ones. */
  children: ReactNode;
  titleId?: string;
  /**
   * `wide`: roomier 40/72px gaps (About "who we are").
   * `even`: same gaps with two equal columns (About mission).
   */
  spacing?: 'default' | 'wide' | 'even';
}

/** Title block on the left, explanatory copy on the right. */
export function SplitIntro({ eyebrow, title, children, titleId, spacing = 'default' }: SplitIntroProps) {
  return (
    <div className={cn(styles.row, spacing !== 'default' && styles.wide, spacing === 'even' && styles.even)}>
      <div className={styles.title}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading id={titleId}>{title}</Heading>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
