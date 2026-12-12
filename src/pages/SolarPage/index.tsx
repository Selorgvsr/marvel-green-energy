import heroImage from '@/assets/images/site/patan.webp';
import { AnchorNav } from '@/components/common/AnchorNav';
import { CardGrid } from '@/components/common/CardGrid';
import { CtaBand } from '@/components/common/CtaBand';
import { DefinitionList } from '@/components/common/DefinitionList';
import { FigureSplit } from '@/components/common/FigureSplit';
import { FlowDiagram } from '@/components/common/FlowDiagram';
import { Hero, HeroNote } from '@/components/common/Hero';
import { ProjectCard } from '@/components/common/ProjectCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PLACES, SOLAR_CATEGORIES, SOLAR_SECTIONS, SOURCES_FLOW } from './data';
import styles from './SolarPage.module.css';

export default function SolarPage() {
  useDocumentTitle('Solar Power Generation');

  return (
    <>
      <Hero
        image={heroImage}
        eyebrow="Solar Power Generation"
        title="Solar power, generated where it fits best"
        actions={<ButtonLink to={ROUTES.projects}>See all projects ›</ButtonLink>}
      >
        <HeroNote
          lead="We build solar plants on open land, on working farms and on the roofs of factories and offices."
          points={[
            'Every site is chosen for strong sunlight, a nearby grid connection and steady demand.',
            'Power is stored in battery storage and supplied to the grid or directly to clients.',
          ]}
        />
      </Hero>

      <AnchorNav items={SOLAR_SECTIONS} />

      <Section tone="plain" className={styles.placesSection}>
        <SectionHeader eyebrow="Solar Power Generation In" title="Four places we generate" />
        <CardGrid min={240}>
          {PLACES.map((place, i) => (
            <a key={place.id} href={`#${place.id}`} className={styles.place}>
              <div className={styles.placeMedia}>
                <img src={place.image} alt={place.alt} title={place.credit} loading="lazy" decoding="async" />
              </div>
              <span className={styles.placeLabel}>
                <span className={styles.placeNumber}>{String(i + 1).padStart(2, '0')}</span>
                {place.label}
              </span>
            </a>
          ))}
        </CardGrid>
        <FlowDiagram
          heading="Where the power goes"
          label="Power from open land, agrivoltaics, industrial and office buildings is stored in battery storage, then supplied to the grid or directly to clients"
          columns={SOURCES_FLOW}
        />
      </Section>

      {SOLAR_CATEGORIES.map((category) => (
        <Section key={category.id} id={category.id} tone={category.tone} gap="lg">
          <FigureSplit image={category.figure.image} alt={category.figure.alt} credit={category.figure.credit}>
            <Eyebrow>{category.eyebrow}</Eyebrow>
            <Heading>{category.title}</Heading>
            {category.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <DefinitionList items={category.facts} />
            {category.link && (
              <ButtonLink to={ROUTES[category.link.to]} variant="dark" size="base" className={styles.readMore}>
                {category.link.label}
              </ButtonLink>
            )}
          </FigureSplit>
          <div className={styles.projects}>
            <h3 className={styles.projectsTitle}>{category.projectsTitle}</h3>
            <CardGrid min={300} mode="fill">
              {category.projects.map((project) => (
                <ProjectCard key={project.heading} variant="static" {...project} />
              ))}
            </CardGrid>
          </div>
        </Section>
      ))}

      <CtaBand heading="Have a site for solar power?" />
    </>
  );
}
