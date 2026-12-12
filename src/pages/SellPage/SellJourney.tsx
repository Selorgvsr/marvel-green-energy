import { cn } from '@/utils/cn';
import type { JourneyStep } from './data';
import styles from './SellPage.module.css';

/** The four hand-offs from a producer's plant to our buyers, with the sale highlighted. */
export function SellJourney({ steps }: { steps: JourneyStep[] }) {
  return (
    <div role="group" aria-label="What happens when you sell to Marvel Green Energy" className={styles.journey}>
      {steps.map((step, i) => (
        <div key={step.title} className={cn(styles.journeyStep, step.highlight && styles.journeyHighlight)}>
          <span className={styles.journeyIndex}>{String(i + 1).padStart(2, '0')}</span>
          <div className={styles.journeyText}>
            <span className={styles.journeyActor}>{step.actor}</span>
            <span className={styles.journeyTitle}>{step.title}</span>
            <span className={styles.journeyCopy}>{step.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
