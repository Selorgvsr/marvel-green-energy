import { memo } from 'react';
import { Link } from 'react-router-dom';
import { projectRoute } from '@/constants/routes';
import type { PortfolioProject } from '@/constants/portfolio';
import type { CategoryFilter, SortOrder } from '@/hooks/useProjectFilters';
import { cn } from '@/utils/cn';
import { CATEGORY_TOTALS, TABLE_ORDER } from './data';
import styles from './ProjectsPage.module.css';

/* ---------- Photo tile linking to a project ---------- */

export const ProjectTile = memo(function ProjectTile({ project }: { project: PortfolioProject }) {
  // Battery projects show both power and storage, as in the design.
  const size = project.category === 'battery' ? `${project.capacity} · ${project.output}` : project.capacity;
  return (
    <Link
      to={projectRoute(project.slug)}
      aria-label={`${project.name}, ${project.state}, ${project.capacity}`}
      className={styles.tile}
    >
      <img src={project.image} alt="" loading="lazy" decoding="async" className={styles.tileImage} />
      <div aria-hidden="true" className={styles.tileShade} />
      <span className={styles.tileChip}>
        <span className={styles.tileDot} />
        {project.categoryLabel}
      </span>
      <div className={styles.tileFoot}>
        <div className={styles.tileText}>
          <span className={styles.tileState}>{project.state}</span>
          <span className={styles.tileName}>{project.name}</span>
          <span className={styles.tileSize}>Size: {size}</span>
        </div>
        <span aria-hidden="true" className={styles.tileArrow}>
          →
        </span>
      </div>
    </Link>
  );
});

/* ---------- Filter bar ---------- */

interface ProjectFiltersProps {
  allStates: string[];
  states: string[];
  onToggleState: (state: string) => void;
  category: CategoryFilter;
  categoryOptions: Array<{ key: CategoryFilter; label: string }>;
  onCategory: (value: CategoryFilter) => void;
  sort: SortOrder;
  onSort: (value: SortOrder) => void;
}

const SORTS: Array<{ key: SortOrder; label: string }> = [
  { key: 'az', label: 'A–Z' },
  { key: 'za', label: 'Z–A' },
];

export function ProjectFilters({
  allStates,
  states,
  onToggleState,
  category,
  categoryOptions,
  onCategory,
  sort,
  onSort,
}: ProjectFiltersProps) {
  return (
    <div className={styles.filters}>
      <div className={styles.stateGroup}>
        <span className={styles.filterLabel}>See projects by state(s)</span>
        <div role="group" aria-label="Filter projects by state" className={styles.stateButtons}>
          {allStates.map((state) => {
            const on = states.includes(state);
            return (
              <button
                key={state}
                type="button"
                aria-pressed={on}
                onClick={() => onToggleState(state)}
                className={cn(styles.stateButton, on && styles.stateButtonOn)}
              >
                <span aria-hidden="true" className={cn(styles.checkbox, on && styles.checkboxOn)}>
                  {on ? '✓' : ''}
                </span>
                {state}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.controls}>
        <label className={styles.filterLabel}>
          Category
          <select value={category} onChange={(e) => onCategory(e.target.value as CategoryFilter)} className={styles.select}>
            {categoryOptions.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.sortGroup}>
          <span className={styles.filterLabel}>Sort by</span>
          <div role="group" aria-label="Sort projects" className={styles.segmented}>
            {SORTS.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={sort === option.key}
                onClick={() => onSort(option.key)}
                className={cn(styles.segment, sort === option.key && styles.segmentOn)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Capacity chart and totals table ---------- */

export function CategoryTotals() {
  const tableRows = TABLE_ORDER.map((label) => CATEGORY_TOTALS.find((row) => row.label === label)!);
  return (
    <>
      <div
        role="img"
        aria-label={`Capacity by category: ${CATEGORY_TOTALS.map((row) => `${row.label} ${row.capacity}`).join(', ')}`}
        className={styles.chart}
      >
        <span className={styles.chartLabel}>Capacity by category</span>
        {CATEGORY_TOTALS.map((row) => (
          <div key={row.label} className={styles.chartRow}>
            <span className={styles.chartName}>{row.label}</span>
            <span className={styles.chartBarCell}>
              <span className={styles.chartTrack}>
                <span className={styles.chartBar} style={{ width: `${row.share}%`, background: row.color }} />
              </span>
              <span className={styles.chartValue}>{row.capacity}</span>
            </span>
          </div>
        ))}
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col" className={styles.corner}>
                <span className="visually-hidden">Category</span>
              </th>
              <th scope="col">Projects</th>
              <th scope="col">Capacity</th>
              <th scope="col">Output</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.projects}</td>
                <td>{row.capacity}</td>
                <td>{row.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
