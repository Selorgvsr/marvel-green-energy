import { Link } from 'react-router-dom';
import heroImage from '@/assets/images/solar/cazri.webp';
import aboutImage from '@/assets/images/drawings/agri-about.webp';
import { AnchorNav } from '@/components/common/AnchorNav';
import { CardGrid } from '@/components/common/CardGrid';
import { CtaBand } from '@/components/common/CtaBand';
import { DefinitionList } from '@/components/common/DefinitionList';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { FigureSplit } from '@/components/common/FigureSplit';
import { Hero, HeroNote } from '@/components/common/Hero';
import { BulletList } from '@/components/common/Lists';
import { ProjectCard } from '@/components/common/ProjectCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Subsection } from '@/components/common/Subsection';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { AGRI_PROJECTS } from '@/constants/projects';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AgrivoltaicDiagram } from './AgrivoltaicDiagram';
import {
  ABOUT_FACTS,
  AGRI_SECTIONS,
  DIAGRAM_LEGEND,
  GOOD_SITE,
  KEY_BENEFITS,
  POWER_USES,
  SOLAR_BENEFITS,
  WHY_IT_MATTERS,
} from './data';
import styles from './AgrivoltaicsPage.module.css';

export default function AgrivoltaicsPage() {
  useDocumentTitle('Agrivoltaics');

  return (
    <>
      <Hero
        wide
        image={heroImage}
        breadcrumb={{ label: 'Solar Power Generation', to: ROUTES.solar, current: 'Agrivoltaics' }}
        eyebrow="Agrivoltaics"
        title="Growing energy and food together"
        actions={<ButtonLink to="#projects">See agrivoltaics projects ›</ButtonLink>}
      >
        <HeroNote
          lead="Agrivoltaics combines solar power generation and farming on the same piece of land."
          points={[
            'Panels are raised above the fields, so crops grow and animals graze beneath them.',
            'The land keeps producing food while it also produces clean power.',
          ]}
        />
      </Hero>

      <AnchorNav items={AGRI_SECTIONS} />

      <Section id="about" gap="xl">
        <FigureSplit image={aboutImage} alt="Illustration: crops growing between raised solar panel rows">
          <Eyebrow>01 — About agrivoltaics</Eyebrow>
          <Heading>One piece of land, two harvests</Heading>
          <p>
            Agrivoltaics merges agriculture and solar energy production. Instead of choosing between a farm and a solar plant, the
            same land does both: panels generate renewable power above, and crops or livestock are raised below.
          </p>
          <p>
            This dual-use approach makes the most of every acre. It supports clean energy generation, protects crops from extreme
            weather and gives farmers a second source of income from the power their land generates.
          </p>
          <DefinitionList items={ABOUT_FACTS} />
        </FigureSplit>

        <Subsection
          title="Why agrivoltaics matters"
          intro="It answers two needs at once, more clean energy and more food, without one taking land from the other."
        >
          <FeatureGrid items={WHY_IT_MATTERS} min={300} size="sm" surface="soft" />
        </Subsection>

        <Subsection
          title="What goes into a good agrivoltaic site"
          intro="Energy and farming have to be designed together, from the height of the panels to the crops chosen beneath them."
        >
          <FeatureGrid items={GOOD_SITE} min={300} size="sm" surface="outlined" />
        </Subsection>
      </Section>

      <Section id="solar" tone="peach" gap="xl">
        <FigureSplit
          media={<AgrivoltaicDiagram />}
          overlay={
            <div className={styles.legend}>
              {DIAGRAM_LEGEND.map((item, i) => (
                <span key={item}>
                  <b>{i + 1}</b> {item}
                </span>
              ))}
            </div>
          }
        >
          <Eyebrow>02 — Solar in agrivoltaics</Eyebrow>
          <Heading>Clean power from above the fields</Heading>
          <p>
            Solar panels installed over farmland capture sunlight and convert it into electricity without taking the land out of
            farming. Each array is placed to get the most from the sun while leaving room for crops and grazing below.
          </p>
          <p>
            The power is stored in battery storage and supplied to the government grid or directly to homes, industries and
            enterprises. It cuts reliance on fossil fuels, lowers electricity costs and builds energy independence.
          </p>
          <div className={styles.benefits}>
            <h3 className={styles.benefitsTitle}>What you get</h3>
            <BulletList items={SOLAR_BENEFITS} marker="check" gap={12} />
          </div>
        </FigureSplit>

        <Subsection title="Where the power goes" intro="We supply power to communities, corporates and farms.">
          <FeatureGrid items={POWER_USES} min={210} size="sm" surface="outlined" />
        </Subsection>

        <Subsection title="Key benefits of solar energy">
          <FeatureGrid items={KEY_BENEFITS} min={240} size="sm" surface="outlined" />
        </Subsection>
      </Section>

      <Section id="projects" tone="mint" gap="compact" className={styles.projectsSection}>
        <SectionHeader
          eyebrow="03 — Projects"
          title="Agrivoltaics projects"
          intro="Six sites where farming and solar generation share the land."
          action={
            <Link to={`${ROUTES.projects}?cat=agri`} className={styles.allLink}>
              All projects ›
            </Link>
          }
        />
        <CardGrid min={300} mode="fill">
          {AGRI_PROJECTS.map((project) => (
            <ProjectCard key={project.heading} variant="static" titleAs="h3" {...project} />
          ))}
        </CardGrid>
      </Section>

      <CtaBand
        heading="Have farmland for agrivoltaics?"
        text="Tell us about your land and we will show you how it can grow crops and generate power."
      />
    </>
  );
}
