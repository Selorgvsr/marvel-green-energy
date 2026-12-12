import { Fragment, type ReactNode } from 'react';
import { BulletList } from '@/components/common/Lists';
import { ButtonLink } from '@/components/ui/Button';
import { IconBadge } from '@/components/ui/IconBadge';
import type { IconName } from '@/components/ui/Icon';
import { contactRoute } from '@/constants/routes';
import { cn } from '@/utils/cn';
import type { Audience, DeliveryRoute, HourPattern, TimelineStop } from './data';
import { ROUTE_GUIDE } from './data';
import styles from './BatteryPage.module.css';

/* ---------- Generate → Store → Deliver ---------- */

export function ProcessCards({ steps }: { steps: Array<{ title: string; text: string; image: string; alt: string }> }) {
  return (
    <div className={styles.process}>
      {steps.map((step, i) => (
        <Fragment key={step.title}>
          {i > 0 && (
            <span aria-hidden="true" className={styles.processArrow}>
              <span>→</span>
            </span>
          )}
          <article className={styles.processCard}>
            <div className={styles.processMedia}>
              <img src={step.image} alt={step.alt} loading="lazy" decoding="async" />
            </div>
            <div className={styles.processBody}>
              <div className={styles.processHead}>
                <span className={styles.processNumber}>{i + 1}</span>
                <h3 className={styles.processTitle}>{step.title}</h3>
              </div>
              <p className={styles.processText}>{step.text}</p>
            </div>
          </article>
        </Fragment>
      ))}
    </div>
  );
}

/* ---------- Callouts ---------- */

export function CheckCallout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.checkCallout}>
      <span aria-hidden="true" className={styles.checkCircle}>
        ✓
      </span>
      <p>{children}</p>
    </div>
  );
}

export function BarCallout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.barCallout}>
      <span aria-hidden="true" className={styles.bar} />
      <p>{children}</p>
    </div>
  );
}

/* ---------- Legend swatches ---------- */

export type SwatchKind = 'direct' | 'stored' | 'onDemand' | 'solar' | 'storedGreen' | 'demandLine';

export function Legend({ items, className }: { items: Array<{ kind: SwatchKind; label: string }>; className?: string }) {
  return (
    <div className={cn(styles.legend, className)}>
      {items.map((item) => (
        <span key={item.label} className={styles.legendItem}>
          <span className={cn(styles.swatch, styles[item.kind])} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

/* ---------- Audience cards (grid / industries) ---------- */

export function AudienceCard({ audience }: { audience: Audience }) {
  const { dark } = audience;
  return (
    <article id={audience.id} className={cn(styles.audience, dark ? styles.audienceDark : styles.audienceLight)}>
      <div className={styles.wideMedia}>
        <img src={audience.image} alt={audience.alt} loading="lazy" decoding="async" />
      </div>
      <div className={styles.audienceBody}>
        <span className={styles.cardEyebrow}>{audience.eyebrow}</span>
        <h3 className={styles.cardTitle}>{audience.title}</h3>
        <p className={styles.cardText}>{audience.text}</p>
        <BulletList
          gap={12}
          tone={dark ? 'onDark' : 'muted'}
          className={styles.highlights}
          items={audience.points.map((point) => (
            <>
              <strong>{point.label}</strong> {point.text}
            </>
          ))}
        />
        <div className={styles.cardCta}>
          <ButtonLink to={contactRoute('buy')} variant={dark ? 'primary' : 'dark'}>
            {audience.cta}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

/* ---------- Supply options with 24-hour bars ---------- */

const HOUR_CLASS: Record<string, string> = { '-': styles.hourOff, D: styles.hourDirect, S: styles.hourStored, O: styles.hourOnDemand };

function HourBar({ label, hours }: { label: string; hours: HourPattern }) {
  return (
    <div className={styles.hours}>
      <span className={styles.hoursLabel}>{label}</span>
      <div aria-hidden="true" className={styles.hourGrid}>
        {hours.split('').map((h, i) => (
          <span key={i} className={cn(styles.hour, HOUR_CLASS[h])} />
        ))}
      </div>
      <div aria-hidden="true" className={styles.hourAxis}>
        {['00:00', '06:00', '12:00', '18:00', '24:00'].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function SupplyOptionCard({
  icon,
  index,
  title,
  text,
  hoursLabel,
  hours,
}: {
  icon: IconName;
  index: number;
  title: string;
  text: string;
  hoursLabel: string;
  hours: HourPattern;
}) {
  return (
    <article className={styles.option}>
      <IconBadge icon={icon} index={index} />
      <h3 className={styles.optionTitle}>{title}</h3>
      <p className={styles.optionText}>{text}</p>
      <HourBar label={hoursLabel} hours={hours} />
    </article>
  );
}

/* ---------- Delivery routes ---------- */

function Timeline({ stops }: { stops: TimelineStop[] }) {
  return (
    <ol className={styles.timeline}>
      {stops.map((stop, i) => {
        const last = i === stops.length - 1;
        return (
          <li key={stop.title} className={cn(styles.stop, last && styles.stopLast)}>
            {!last && <span aria-hidden="true" className={styles.stopLine} />}
            <span aria-hidden="true" className={styles.stopDot} />
            <span className={styles.stopText}>
              <strong>{stop.title}</strong>
              <span>{stop.text}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function RouteCard({ route }: { route: DeliveryRoute }) {
  return (
    <article id={route.id} className={styles.route}>
      <figure className={styles.wideMedia}>
        <img src={route.image} alt={route.alt} loading="lazy" decoding="async" />
        <figcaption className={styles.credit}>{route.credit}</figcaption>
      </figure>
      <div className={styles.routeBody}>
        <div className={styles.routeIntro}>
          <span className={styles.cardEyebrow}>{route.eyebrow}</span>
          <h3 className={styles.cardTitle}>{route.title}</h3>
          <p className={styles.cardText}>{route.text}</p>
        </div>
        <div className={styles.travel}>
          <span className={styles.travelLabel}>How the power travels</span>
          <Timeline stops={route.stops} />
          <p className={styles.travelNote}>{route.note}</p>
        </div>
        <div className={styles.routeLists}>
          <div className={styles.routeList}>
            <h4 className={styles.routeListTitle}>Best for</h4>
            <BulletList items={route.bestFor} tone="muted" size={15} />
          </div>
          <div className={styles.routeList}>
            <h4 className={styles.routeListTitle}>What&apos;s needed</h4>
            <BulletList items={route.needs} tone="muted" size={15} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function RouteTable() {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>Which route fits</caption>
        <thead>
          <tr>
            <th scope="col" className={styles.sizeCol}>
              Plant size
            </th>
            <th scope="col">Recommended route</th>
          </tr>
        </thead>
        <tbody>
          {ROUTE_GUIDE.map((row) => (
            <tr key={row.size}>
              <th scope="row">{row.size}</th>
              <td>{row.route}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Industries tiles (on the gradient band) ---------- */

export function IndustryTiles({ items }: { items: Array<{ icon: IconName; label: string }> }) {
  return (
    <ul className={styles.industries}>
      {items.map((item, i) => (
        <li key={item.label} className={styles.industry}>
          <IconBadge icon={item.icon} index={i + 1} variant="dark" />
          <span className={styles.industryLabel}>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 5-step buying timeline ---------- */

export function BuyingSteps({ steps }: { steps: Array<{ title: string; text: string }> }) {
  return (
    <ol className={styles.buySteps}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className={styles.buyStep}>
            <div className={styles.buyStepHead}>
              <span className={cn(styles.buyStepNumber, last && styles.buyStepNumberLast)}>{i + 1}</span>
              <span aria-hidden="true" className={cn(styles.buyStepLine, last && styles.buyStepLineLast)} />
            </div>
            <h3 className={styles.buyStepTitle}>{step.title}</h3>
            <p className={styles.buyStepText}>{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
