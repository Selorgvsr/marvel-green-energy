import { useCallback, useMemo, useState } from 'react';
import type { PortfolioProject, ProjectCategoryKey } from '@/constants/portfolio';

export type CategoryFilter = 'all' | ProjectCategoryKey;
export type SortOrder = 'az' | 'za';

const PAGE_SIZE = 9;

export const CATEGORY_OPTIONS: Array<{ key: CategoryFilter; label: string }> = [
  { key: 'all', label: 'All categories' },
  { key: 'industrial', label: 'Industrial Building' },
  { key: 'office', label: 'Office Building' },
  { key: 'land', label: 'Open Land' },
  { key: 'agri', label: 'Agrivoltaics' },
  { key: 'battery', label: 'Battery Storage' },
];

export const isCategoryFilter = (value: string | null): value is CategoryFilter =>
  !!value && CATEGORY_OPTIONS.some((option) => option.key === value);

/**
 * Filtering, sorting and paging for the Projects list, as specified in the design:
 * any number of states, one category (counts follow the state selection), A–Z or Z–A,
 * nine projects at a time.
 */
export function useProjectFilters(projects: PortfolioProject[], initialCategory: CategoryFilter = 'all') {
  const [category, setCategoryState] = useState<CategoryFilter>(initialCategory);
  const [states, setStates] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOrder>('az');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const allStates = useMemo(() => [...new Set(projects.map((p) => p.state))].sort(), [projects]);

  const inStates = useMemo(
    () => (states.length ? projects.filter((p) => states.includes(p.state)) : projects),
    [projects, states],
  );

  const results = useMemo(() => {
    const list = category === 'all' ? inStates : inStates.filter((p) => p.category === category);
    return [...list].sort((a, b) => (sort === 'za' ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name)));
  }, [inStates, category, sort]);

  const categoryOptions = useMemo(
    () =>
      CATEGORY_OPTIONS.map((option) => ({
        key: option.key,
        label: `${option.label} (${option.key === 'all' ? inStates.length : inStates.filter((p) => p.category === option.key).length})`,
      })),
    [inStates],
  );

  const toggleState = useCallback((state: string) => {
    setStates((current) => (current.includes(state) ? current.filter((s) => s !== state) : [...current, state]));
    setLimit(PAGE_SIZE);
  }, []);

  const setCategory = useCallback((value: CategoryFilter) => {
    setCategoryState(value);
    setLimit(PAGE_SIZE);
  }, []);

  const clear = useCallback(() => {
    setCategoryState('all');
    setStates([]);
    setLimit(PAGE_SIZE);
  }, []);

  const shown = results.slice(0, limit);

  return {
    allStates,
    states,
    toggleState,
    category,
    setCategory,
    categoryOptions,
    sort,
    setSort,
    shown,
    total: results.length,
    hasMore: results.length > limit,
    showMore: () => setLimit((n) => n + PAGE_SIZE),
    isFiltered: category !== 'all' || states.length > 0,
    isEmpty: projects.length > 0 && results.length === 0,
    clear,
    summary: `Showing ${shown.length} of ${results.length} project${results.length === 1 ? '' : 's'}`,
  };
}
