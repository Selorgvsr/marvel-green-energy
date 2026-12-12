import type { ReactNode } from 'react';
import { IconBadge } from '@/components/ui/IconBadge';
import type { IconName } from '@/components/ui/Icon';
import { SmartLink } from './SmartLink';
import styles from './OptionCard.module.css';

interface OptionCardProps {
  icon: IconName;
  index: number;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  link?: { to: string; label: string };
}

/** Tall outlined card introducing one option, with a "Learn more" link. */
export function OptionCard({ icon, index, title, subtitle, children, link }: OptionCardProps) {
  return (
    <article className={styles.card}>
      <IconBadge icon={icon} index={index} />
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <p className={styles.text}>{children}</p>
      {link && (
        <SmartLink to={link.to} className={styles.link}>
          {link.label}
        </SmartLink>
      )}
    </article>
  );
}
