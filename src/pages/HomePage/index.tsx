import { Link } from 'react-router-dom';
import heroImage from '@/assets/images/site/karAerial.webp';
import { CardGrid } from '@/components/common/CardGrid';
import { CtaBand } from '@/components/common/CtaBand';
import { FaqList } from '@/components/common/FaqList';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { FlowDiagram } from '@/components/common/FlowDiagram';
import { Hero } from '@/components/common/Hero';
import { LinkCard } from '@/components/common/LinkCard';
import { ProjectCard } from '@/components/common/ProjectCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { StepList } from '@/components/common/StepList';
import { ButtonLink } from '@/components/ui/Button';
import { PullQuote } from '@/components/ui/PullQuote';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BUYERS, FEATURED_PROJECTS, HOME_FAQ, POWER_FLOW, PROCESS_STEPS, WAYS_IN, WHY_US } from './data';
import styles from './HomePage.module.css';

export default function HomePage() {
  useDocumentTitle();

  return (
    <>
      <Hero
        variant="home"
        image={heroImage}
        eyebrow="Powering the Energy Transition"
        title="Solar power, produced, stored and supplied"
        lead="Marvel Green Energy generates solar power, stores it in batteries, and supplies it to data centers, industries, government bodies and large businesses."
        actions={
          <>
            <ButtonLink to={ROUTES.buy}>Buy Solar Power ›</ButtonLink>
            <ButtonLink to={ROUTES.sell} variant="accent">
              Sell Solar Power
            </ButtonLink>
          </>
        }
      />

      <Section gap="lg">
        <SectionHeader eyebrow="From Sun to Supply" title="Produce → Store → Supply" />
        <FlowDiagram
          label="Sunlight is turned into power at our solar plants, stored in battery storage, then supplied to the government grid or directly to clients"
          columns={POWER_FLOW}
        />
        <StepList steps={PROCESS_STEPS} />
      </Section>

      <Section tone="peach" gap="lg">
        <Heading>Six Ways In</Heading>
        <CardGrid min={320}>
          {WAYS_IN.map((item, i) => (
            <LinkCard key={item.title} to={item.to} icon={item.icon} index={i + 1} title={item.title}>
              {item.text}
            </LinkCard>
          ))}
        </CardGrid>
      </Section>

      <Section tone="plain" gap="lg">
        <Heading>Who Buys From Us</Heading>
        <CardGrid as="ul" min={200}>
          {BUYERS.map((buyer) => (
            <li key={buyer.label} className={styles.buyer}>
              <div className={styles.buyerMedia}>
                <img src={buyer.image} alt={buyer.alt} title={buyer.credit} loading="lazy" decoding="async" />
              </div>
              <span className={styles.buyerLabel}>{buyer.label}</span>
            </li>
          ))}
        </CardGrid>
      </Section>

      <Section tone="mint" gap="lg">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Proof at scale"
          action={
            <Link to={ROUTES.projects} className={styles.textLink}>
              All projects ›
            </Link>
          }
        />
        <CardGrid min={270}>
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.heading} {...project} />
          ))}
        </CardGrid>
      </Section>

      <Section tone="peach" id="who-we-are">
        <div className={styles.about}>
          <div className={styles.aboutTitle}>
            <Eyebrow>Who we are</Eyebrow>
            <Heading>A renewable energy aggregator working toward 100% sustainable goals</Heading>
          </div>
          <div className={styles.aboutBody}>
            <Text size={18}>
              We bring buyers and sellers of renewable energy together on one platform, and add value-added services that make
              clean power an economic choice for corporates and individuals.
            </Text>
            <Text size={18}>
              Our aim is to work with organisations and individuals to bring clean, sustainably produced energy to more places, and
              to reduce the CO₂ footprint through our renewable energy mission.
            </Text>
            <PullQuote>“Let’s go with Marvel Green Energy to protect the next generation.”</PullQuote>
            <Link to={ROUTES.about} className={styles.textLink}>
              About Marvel Green Energy ›
            </Link>
          </div>
        </div>
      </Section>

      <Section id="why-us">
        <SectionHeader
          eyebrow="Why Marvel Green Energy"
          title="One partner from generation to supply"
          aside="We produce, store and supply solar power ourselves, so buyers deal with one accountable team."
        />
        <FeatureGrid items={WHY_US} min={320} />
      </Section>

      <Section tone="mint" id="faq">
        <SectionHeader eyebrow="FAQ" title="Common questions" />
        <FaqList items={HOME_FAQ} />
      </Section>

      <CtaBand />
    </>
  );
}
