import type { ReactNode } from 'react';
import { Rings, Sunburst } from '@/components/ui/Decorations';
import type { SectionTone } from '@/types';
import { cn } from '@/utils/cn';
import styles from './Section.module.css';

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  /** Accessible name when the section has no visible heading. */
  label?: string;
  labelledBy?: string;
  /** Vertical gap between direct children: sm 24 · compact 32 · md 40 · lg 48 · xl 56–88px. */
  gap?: 'sm' | 'compact' | 'md' | 'lg' | 'xl';
  className?: string;
  innerClassName?: string;
  /** Peach/mint bands show their corner mark unless turned off (some design bands are plain). */
  decorated?: boolean;
}

/**
 * Full-width band with the design's vertical rhythm and a 1280px container.
 * Peach sections carry the sun mark, mint sections the rings, as in the handoff.
 */
export function Section({
  children,
  tone = 'white',
  id,
  label,
  labelledBy,
  gap = 'md',
  className,
  innerClassName,
  decorated = true,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn(styles.section, styles[tone], className)}
    >
      {decorated && tone === 'peach' && <Sunburst variant="peach" />}
      {decorated && tone === 'gradient' && <Sunburst variant="light" />}
      {decorated && tone === 'mint' && <Rings />}
      <div className={cn('container', styles.inner, styles[`gap-${gap}`], innerClassName)}>{children}</div>
    </section>
  );
}
