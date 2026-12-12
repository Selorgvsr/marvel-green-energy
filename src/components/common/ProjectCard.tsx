import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import type { Project } from '@/types';
import { cn } from '@/utils/cn';
import { slugify } from '@/utils/slugify';
import styles from './ProjectCard.module.css';

/** Label for the second stat, derived from the unit of `output` (as in the design). */
function outputLabel(output: string): string {
  if (/kWh/.test(output)) return 'Annual output';
  if (/acre/.test(output)) return 'Land area';
  if (/MWh/.test(output)) return 'Storage';
  if (/home/.test(output)) return 'Homes served';
  return 'Output';
}

interface ProjectCardProps extends Project {
  /** `link` opens the project page; `static` is an informational card with a description. */
  variant?: 'link' | 'static';
  description?: string;
  /** Override the second stat's label when the unit doesn't imply it. */
  outputTitle?: string;
  /** Heading level for the card title (defaults: h3 for links, h4 for static cards). */
  titleAs?: 'h3' | 'h4';
}

/** Project tile with photo, category chip and two key figures. */
export const ProjectCard = memo(function ProjectCard({
  heading,
  image,
  category,
  location,
  capacity,
  output,
  note,
  href,
  description,
  outputTitle,
  titleAs,
  variant = 'link',
}: ProjectCardProps) {
  const isLink = variant === 'link';
  const Title = titleAs ?? (isLink ? 'h3' : 'h4');

  const content = (
    <>
      <div className={cn(styles.media, !isLink && styles.mediaPlain)}>
        <img src={image} alt={heading} loading="lazy" decoding="async" className={styles.image} />
        <span className={styles.chip}>
          <span className={styles.dot} />
          {category}
        </span>
      </div>
      <div className={styles.body}>
        <Title className={styles.title}>{heading}</Title>
        <p className={cn(styles.location, !isLink && styles.locationSmall)}>{location}</p>
        {description && <p className={styles.description}>{description}</p>}
        <dl className={styles.stats}>
          <div className={styles.stat}>
            <dt className={styles.label}>Capacity</dt>
            <dd className={styles.value}>{capacity}</dd>
          </div>
          <div className={styles.stat}>
            <dt className={styles.label}>{outputTitle ?? outputLabel(output)}</dt>
            <dd className={styles.value}>{output}</dd>
          </div>
        </dl>
        {note && <p className={styles.note}>{note}</p>}
        {isLink && <span className={styles.cta}>View project ›</span>}
      </div>
    </>
  );

  if (!isLink) return <article className={styles.card}>{content}</article>;

  return (
    <Link to={href ?? `${ROUTES.projects}/${slugify(heading)}`} className={cn(styles.card, styles.linkCard)}>
      {content}
    </Link>
  );
});
