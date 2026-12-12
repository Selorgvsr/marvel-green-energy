import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './CardGrid.module.css';

interface CardGridProps {
  children: ReactNode;
  /** Minimum column width before the grid wraps (the design's minmax value). */
  min?: number;
  gap?: number;
  /** `fill` keeps empty tracks so a short last row doesn't stretch. */
  mode?: 'fit' | 'fill';
  as?: ElementType;
  className?: string;
  ariaLabel?: string;
}

/** Responsive auto-fit grid: `repeat(auto-fit, minmax(min(100%, Npx), 1fr))`. */
export function CardGrid({ children, min = 320, gap = 16, mode = 'fit', as: Tag = 'div', className, ariaLabel }: CardGridProps) {
  const style = { '--grid-min': `${min}px`, '--grid-gap': `${gap}px` } as CSSProperties;
  return (
    <Tag className={cn(styles.grid, mode === 'fill' && styles.fill, className)} style={style} aria-label={ariaLabel}>
      {children}
    </Tag>
  );
}
