import { ButtonLink } from '@/components/ui/Button';
import { Sunburst } from '@/components/ui/Decorations';
import { ROUTES } from '@/constants/routes';
import styles from './CtaBand.module.css';

interface CtaBandProps {
  heading?: string;
  text?: string;
  label?: string;
  to?: string;
}

/** Gradient call-to-action panel that closes most pages. */
export function CtaBand({
  heading = 'Talk to us about buying or selling solar power',
  text,
  label = 'Contact Us ›',
  to = ROUTES.contact,
}: CtaBandProps) {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <Sunburst variant="light" />
        <div className={styles.copy}>
          <h2 className={styles.heading}>{heading}</h2>
          {text && <p className={styles.text}>{text}</p>}
        </div>
        <ButtonLink to={to} variant="light" size="lg">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
