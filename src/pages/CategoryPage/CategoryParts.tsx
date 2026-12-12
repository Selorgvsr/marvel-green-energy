import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { PortfolioProject } from '@/constants/portfolio';
import { PROJECT_DETAILS } from '@/constants/projectDetails';
import { projectRoute } from '@/constants/routes';
import { cn } from '@/utils/cn';
import type { CategoryContent } from './data';
import styles from './CategoryPage.module.css';

export interface Installation extends PortfolioProject {
  segment: string;
  place: string;
}

/** Category projects with the extra fields the page shows (segment and "City, State"). */
export function toInstallations(projects: PortfolioProject[], content: CategoryContent): Installation[] {
  const segmentOf = (p: PortfolioProject) =>
    content.segments ? content.segments[p.name] || '' : p.mw >= 100 ? '100 MW and above' : 'Under 100 MW';
  return projects.map((p) => ({ ...p, segment: segmentOf(p), place: (p.city ? `${p.city}, ` : '') + p.state }));
}

/* ---------- Landmark projects: the three largest ---------- */

export function LandmarkProjects({ installations }: { installations: Installation[] }) {
  const landmark = useMemo(
    () =>
      [...installations]
        .sort((a, b) => b.mw - a.mw)
        .slice(0, 3)
        .map((p) => {
          const facts = Object.fromEntries((PROJECT_DETAILS[p.slug]?.facts ?? []).map((f) => [f.label, f.value]));
          const bullets = [`${p.place}, India`];
          if (facts['Clean energy generated per year']) bullets.push(`${facts['Clean energy generated per year']} of clean energy a year`);
          if (facts['Land area']) bullets.push(`${facts['Land area']} shared with farming`);
          return { project: p, title: `${p.capacity} — ${p.name}`, bullets };
        }),
    [installations],
  );

  return (
    <div className={styles.landmarkGrid}>
      {landmark.map(({ project, title, bullets }) => (
        <article key={project.slug} className={styles.landmark}>
          <div className={styles.landmarkMedia}>
            <img src={project.image} alt={project.name} loading="lazy" decoding="async" />
          </div>
          <div className={styles.landmarkBody}>
            <h3 className={styles.landmarkTitle}>{title}</h3>
            <ul className={styles.landmarkBullets}>
              {bullets.map((b) => (
                <li key={b}>
                  <span aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link to={projectRoute(project.slug)} className={styles.knowMore}>
              Know more ›
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- Installations with segment and state filters ---------- */

function PillGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className={styles.filterRow}>
      <span className={styles.filterLabel}>{label}</span>
      <div role="group" aria-label={label} className={styles.pills}>
        {['All', ...options].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
            className={cn(styles.pill, option === value && styles.pillOn)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Installations({ installations, segLabel }: { installations: Installation[]; segLabel: string }) {
  const [segment, setSegment] = useState('All');
  const [state, setState] = useState('All');
  const segments = useMemo(() => [...new Set(installations.map((p) => p.segment))].sort(), [installations]);
  const states = useMemo(() => [...new Set(installations.map((p) => p.state))].sort(), [installations]);
  const list = installations.filter((p) => (segment === 'All' || p.segment === segment) && (state === 'All' || p.state === state));

  return (
    <>
      <div className={styles.filters}>
        <PillGroup label={`Filter by ${segLabel.toLowerCase()}`} options={segments} value={segment} onChange={setSegment} />
        <PillGroup label="Filter by state" options={states} value={state} onChange={setState} />
      </div>
      <span aria-live="polite" className={styles.summary}>
        Showing {list.length} of {installations.length} installations
      </span>
      <div className={styles.installGrid}>
        {list.map((p) => (
          <Link key={p.slug} to={projectRoute(p.slug)} className={styles.install}>
            <div className={styles.installMedia}>
              <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
            </div>
            <div className={styles.installBody}>
              <h3 className={styles.installTitle}>{p.name}</h3>
              <dl className={styles.installFacts}>
                <dt>Location</dt>
                <dd>{p.place}</dd>
                <dt>Size</dt>
                <dd className={styles.strong}>{p.capacity}</dd>
                <dt>{segLabel}</dt>
                <dd>{p.segment}</dd>
              </dl>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
