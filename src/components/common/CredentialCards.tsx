import { CREDENTIALS } from '@/constants/certifications';
import { cn } from '@/utils/cn';
import { CardGrid } from './CardGrid';
import styles from './CredentialCards.module.css';

/** ISO certifications and safety commitment. Card colour follows the section band. */
export function CredentialCards({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <CardGrid as="ul" min={260}>
      {CREDENTIALS.map((item) => (
        <li key={item.label} className={cn(styles.card, size === 'lg' && styles.lg)}>
          <span className={cn(styles.label, item.code && styles.code)}>{item.label}</span>
          <p className={styles.text}>{item.text}</p>
        </li>
      ))}
    </CardGrid>
  );
}
