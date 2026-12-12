import { Icon, type IconName } from './Icon';
import { cn } from '@/utils/cn';
import styles from './IconBadge.module.css';

interface IconBadgeProps {
  icon: IconName;
  /** Step number shown on the right, e.g. "01". */
  index?: string | number;
  /** `dark` is the translucent version used on dark green bands. */
  variant?: 'light' | 'dark';
  /** `sm` uses the 12px number of compact cards. */
  indexSize?: 'md' | 'sm';
  className?: string;
}

const pad = (n: string | number) => (typeof n === 'number' ? String(n).padStart(2, '0') : n);

/** 46px rounded icon tile, optionally paired with a mono step number. */
export function IconBadge({ icon, index, variant = 'light', indexSize = 'md', className }: IconBadgeProps) {
  const tile = (
    <span aria-hidden="true" className={cn(styles.tile, variant === 'dark' && styles.tileDark)}>
      <Icon name={icon} />
    </span>
  );
  if (index === undefined) return tile;
  return (
    <span className={cn(styles.row, className)}>
      {tile}
      <span className={cn(styles.index, indexSize === 'sm' && styles.indexSm, variant === 'dark' && styles.indexDark)}>
        {pad(index)}
      </span>
    </span>
  );
}
