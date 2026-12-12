import type { ReactNode } from 'react';
import { IconBadge } from '@/components/ui/IconBadge';
import type { IconName } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';
import styles from './FeatureCard.module.css';

export type FeatureSurface = 'auto' | 'soft' | 'outlined' | 'dark';

interface FeatureCardProps {
  /** Without an icon, only the number is shown. */
  icon?: IconName;
  index?: number;
  title: ReactNode;
  children?: ReactNode;
  /**
   * `auto` follows the section (soft green on white bands, white on tinted bands);
   * `soft` is always soft green with a hairline; `outlined` is white with a hairline;
   * `dark` sits on dark green bands.
   */
  surface?: FeatureSurface;
  /** `sm` is the compact card used in denser grids (h4 title, 15px copy). */
  size?: 'md' | 'sm';
  titleSize?: 'md' | 'lg';
  className?: string;
}

/** Card with a numbered icon tile, a title and a short description. */
export function FeatureCard({
  icon,
  index,
  title,
  children,
  surface = 'auto',
  size = 'md',
  titleSize = 'md',
  className,
}: FeatureCardProps) {
  const Title = size === 'sm' ? 'h4' : 'h3';
  return (
    <article className={cn(styles.card, styles[surface], size === 'sm' && styles.sm, className)}>
      {icon ? (
        <IconBadge icon={icon} index={index} variant={surface === 'dark' ? 'dark' : 'light'} indexSize={size} />
      ) : (
        index !== undefined && <span className={styles.number}>{String(index).padStart(2, '0')}</span>
      )}
      <Title className={cn(styles.title, titleSize === 'lg' && styles.titleLg)}>{title}</Title>
      {children && <div className={styles.body}>{children}</div>}
    </article>
  );
}
