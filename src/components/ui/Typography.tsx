import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Typography.module.css';

interface TextProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  id?: string;
}

/** Small mono, uppercase label above headings. Colour follows the section tone. */
export function Eyebrow({ children, className, as: Tag = 'span' }: TextProps) {
  return <Tag className={cn(styles.eyebrow, className)}>{children}</Tag>;
}

/** Section heading (h2 by default) at the design's fluid 30–46px size. */
export function Heading({ children, className, as: Tag = 'h2', id }: TextProps) {
  return (
    <Tag id={id} className={cn(styles.heading, className)}>
      {children}
    </Tag>
  );
}

/** Body copy paragraph; `size` follows the design's 15/16/17/18px steps. */
export function Text({
  children,
  className,
  size = 16,
  as: Tag = 'p',
}: TextProps & { size?: 15 | 16 | 17 | 18 }) {
  return <Tag className={cn(styles.text, styles[`text${size}`], className)}>{children}</Tag>;
}
