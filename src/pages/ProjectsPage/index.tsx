import { useSearchParams } from 'react-router-dom';
import heroImage from '@/assets/images/site/bhadla.webp';
import portfolioImage from '@/assets/images/site/panelFlat.webp';
import { CtaBand } from '@/components/common/CtaBand';
import { FaqList } from '@/components/common/FaqList';
import { Hero } from '@/components/common/Hero';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { StepList } from '@/components/common/StepList';
import { Button } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { PORTFOLIO } from '@/constants/portfolio';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { isCategoryFilter, useProjectFilters } from '@/hooks/useProjectFilters';
import { LIFECYCLE, PROJECTS_FAQ } from './data';
import { CategoryTotals, ProjectFilters, ProjectTile } from './ProjectsParts';
import styles from './ProjectsPage.module.css';

export default function ProjectsPage() {
  useDocumentTitle('Projects');
  const [params] = useSearchParams();
  const preset = params.get('cat');
  const filters = useProjectFilters(PORTFOLIO, isCategoryFilter(preset) ? preset : 'all');

  return (
    <>
      <Hero
        variant="banner"
        image={heroImage}
        eyebrow="Our Projects"
        title="Every project, in one place"
        lead="From industrial rooftops and open-land solar parks to agrivoltaic farms and battery storage."
      />

      <Section tone="plain">
        <div className={styles.portfolio}>
          <figure className={styles.portfolioFigure}>
            <img src={portfolioImage} alt="Close-up of solar panels" loading="lazy" decoding="async" />
            <figcaption className={styles.portfolioCredit}>Photo: Ranjithsiji · CC BY-SA 3.0</figcaption>
          </figure>
          <div className={styles.portfolioCopy}>
            <Eyebrow>Our Portfolio</Eyebrow>
            <Heading>Built, owned and operated for the long term</Heading>
            <p>
              Our projects show how we work: engineered for long-term performance, built with safety first and operated for decades.
              Each one generates or stores clean power for data centers, industries, government bodies and large businesses.
            </p>
            <p>Below is a selection of projects across India. Open any project for its photos, summary, facts and figures.</p>
          </div>
        </div>
      </Section>

      <Section id="all-projects" tone="mint" gap="compact" className={styles.listSection}>
        <SectionHeader
          eyebrow="Select Projects"
          title="Select solar and storage projects"
          aside="Below is a sampling of our projects across India. Open any project for its photos, summary and facts & figures."
          className={styles.listHeader}
        />

        <ProjectFilters
          allStates={filters.allStates}
          states={filters.states}
          onToggleState={filters.toggleState}
          category={filters.category}
          categoryOptions={filters.categoryOptions}
          onCategory={filters.setCategory}
          sort={filters.sort}
          onSort={filters.setSort}
        />

        <div className={styles.summaryRow}>
          <span aria-live="polite" className={styles.summary}>
            {filters.summary}
          </span>
          {filters.isFiltered && (
            <button type="button" onClick={filters.clear} className={styles.clear}>
              Clear filters
            </button>
          )}
        </div>

        {filters.shown.length > 0 && (
          <ul className={styles.tiles}>
            {filters.shown.map((project) => (
              <li key={project.slug}>
                <ProjectTile project={project} />
              </li>
            ))}
          </ul>
        )}

        {filters.hasMore && (
          <Button variant="accent" onClick={filters.showMore} className={styles.more}>
            Show more projects
          </Button>
        )}

        {filters.isEmpty && (
          <div className={styles.empty}>
            <span className={styles.emptyText}>No projects in this category yet — check back soon.</span>
            <Button variant="accent" size="sm" onClick={filters.clear} className={styles.emptyButton}>
              Show all projects
            </Button>
          </div>
        )}
      </Section>

      <Section tone="peach">
        <SectionHeader eyebrow="By category" title="The portfolio by category" aside="Totals of the projects listed on this page." />
        <CategoryTotals />
      </Section>

      <Section>
        <SectionHeader eyebrow="Project lifecycle" title="How every project is delivered" />
        <StepList steps={LIFECYCLE} min={220} />
      </Section>

      <Section id="faq" tone="mint">
        <SectionHeader eyebrow="FAQ" title="Project questions" />
        <FaqList items={PROJECTS_FAQ} />
      </Section>

      <CtaBand heading="Your project could be next" />
    </>
  );
}
