import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './MediaCard.module.css';

interface MediaCardProps {
  image: string;
  alt: string;
  title: ReactNode;
  /** Photo attribution, shown as a tooltip as in the design. */
  credit?: string;
  /** Image box shape. */
  ratio?: '4/3' | '16/9' | '16/10';
  children?: ReactNode;
  as?: 'li' | 'article' | 'div';
  /** Borderless cards sit on tinted bands. */
  bordered?: boolean;
  /** `roomy` uses more padding and a 22px title. */
  density?: 'default' | 'roomy';
  /** Card background. */
  surface?: 'white' | 'soft';
  className?: string;
}

/** Card with an image on top and a title (and optional copy) below. */
export function MediaCard({
  image,
  alt,
  title,
  credit,
  ratio = '4/3',
  children,
  as: Tag = 'li',
  bordered = true,
  density = 'default',
  surface = 'white',
  className,
}: MediaCardProps) {
  return (
    <Tag
      className={cn(
        styles.card,
        bordered && styles.bordered,
        density === 'roomy' && styles.roomy,
        surface === 'soft' && styles.soft,
        className,
      )}
    >
      <div className={styles.media} style={{ aspectRatio: ratio.replace('/', ' / ') }}>
        <img src={image} alt={alt} title={credit} loading="lazy" decoding="async" />
      </div>
      {children ? (
        <div className={styles.body}>
          <h3 className={styles.heading}>{title}</h3>
          {children}
        </div>
      ) : (
        <span className={styles.title}>{title}</span>
      )}
    </Tag>
  );
}
