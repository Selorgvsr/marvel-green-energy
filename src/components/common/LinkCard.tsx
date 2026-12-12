import type { ReactNode } from 'react';
import { SmartLink } from './SmartLink';
import { IconBadge } from '@/components/ui/IconBadge';
import type { IconName } from '@/components/ui/Icon';
import styles from './LinkCard.module.css';

interface LinkCardProps {
  to: string;
  icon: IconName;
  index: number;
  title: ReactNode;
  children: ReactNode;
  cta?: string;
}

/** Whole-card link with icon, title, description and an "Explore ›" cue. */
export function LinkCard({ to, icon, index, title, children, cta = 'Explore ›' }: LinkCardProps) {
  return (
    <SmartLink to={to} className={styles.card}>
      <IconBadge icon={icon} index={index} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{children}</p>
      <span className={styles.cta}>{cta}</span>
    </SmartLink>
  );
}
