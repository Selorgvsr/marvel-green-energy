import type { ReactNode } from 'react';
import { IconBadge } from '@/components/ui/IconBadge';
import type { IconName } from '@/components/ui/Icon';
import { CardGrid } from './CardGrid';
import styles from './StepList.module.css';

export interface Step {
  icon: IconName;
  title: ReactNode;
  text: ReactNode;
}

interface StepListProps {
  steps: Step[];
  min?: number;
  gap?: number;
  ariaLabel?: string;
}

/** Ordered steps, each topped by a heavy rule, an icon tile and its number. */
export function StepList({ steps, min = 240, gap = 32, ariaLabel }: StepListProps) {
  return (
    <CardGrid as="ol" min={min} gap={gap} ariaLabel={ariaLabel}>
      {steps.map((step, i) => (
        <li key={i} className={styles.step}>
          <IconBadge icon={step.icon} index={i + 1} />
          <h3 className={styles.title}>{step.title}</h3>
          <p className={styles.text}>{step.text}</p>
        </li>
      ))}
    </CardGrid>
  );
}
