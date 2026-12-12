import heroImage from '@/assets/images/solar/bhopal.webp';
import { AnchorNav } from '@/components/common/AnchorNav';
import { CardGrid } from '@/components/common/CardGrid';
import { CredentialCards } from '@/components/common/CredentialCards';
import { CtaBand } from '@/components/common/CtaBand';
import { FaqList } from '@/components/common/FaqList';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { Hero } from '@/components/common/Hero';
import { MediaCard } from '@/components/common/MediaCard';
import { NumberedList } from '@/components/common/NumberedList';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { CALCULATION_STEPS, CARBON_FAQ, CARBON_SECTIONS, EARNING_STEPS, IMPACT, SDG_TARGETS, WHY_IT_MATTERS } from './data';
import styles from './CarbonPage.module.css';

export default function CarbonPage() {
  useDocumentTitle('Carbon Credit & Sustainability');

  return (
    <>
      <Hero
        image={heroImage}
        imagePosition="center 20%"
        eyebrow="Carbon Credit & Sustainability"
        title="Clean power earns carbon credits"
        lead="Carbon credits are given for producing renewable energy from solar. Every project we run also reports its wider sustainability impact."
        actions={<ButtonLink to={ROUTES.contact}>Contact Us ›</ButtonLink>}
      />

      <AnchorNav items={CARBON_SECTIONS} />

      <Section id="carbon-credits" tone="plain" gap="xl">
        <div className={styles.split}>
          <div className={styles.splitCopy}>
            <Eyebrow>Carbon Credit</Eyebrow>
            <Heading>Solar generation earns credits</Heading>
            <p className={styles.lead}>
              When we produce renewable energy from solar, carbon credits are given. One credit represents one tonne of CO₂-equivalent
              avoided.
            </p>
          </div>
          <div className={styles.unitCard}>
            <span className={styles.unitLabel}>The unit</span>
            <div className={styles.equation}>
              <span className={styles.big}>1 credit</span>
              <span className={styles.equals}>=</span>
              <span className={styles.big}>1 t CO₂e</span>
            </div>
            <span className={styles.unitNote}>avoided</span>
          </div>
        </div>

        <div className={styles.earning}>
          <div className={styles.earningHead}>
            <Eyebrow>How Credits Are Earned</Eyebrow>
            <h3 className={styles.subHeading}>Generate → Measure &amp; verify → Credits issued</h3>
          </div>
          <NumberedList items={EARNING_STEPS} min={260} gap={32} size="lg" />
        </div>
      </Section>

      <Section id="sustainability" tone="dark" gap="lg">
        <SectionHeader
          eyebrow="Sustainability"
          title="Measurable impact, transparently reported"
          aside="Every project is designed to cut emissions, optimize land and water use, and support the communities around it."
        />
      </Section>

      <Section id="climate">
        <div className={styles.split}>
          <div className={styles.climateCopy}>
            <Eyebrow>Fight against climate change</Eyebrow>
            <Heading>Replacing carbon-intensive energy</Heading>
            <p className={styles.body}>
              Human health is vulnerable to climate change. A changing environment brings more heat stress, waterborne disease, poor air
              quality, and diseases carried by insects and rodents. Extreme weather makes these threats worse.
            </p>
            <p className={styles.body}>
              Increasing the supply of renewable energy lets us replace carbon-intensive sources and significantly reduce global warming
              emissions. Our solar, wind and bioenergy services cut the carbon footprint and improve the quality of human life.
            </p>
          </div>
          <div className={styles.statCard}>
            <span className={styles.stat}>~81%</span>
            <span className={styles.statNote}>Possible reduction in electricity-sector emissions from renewable energy</span>
          </div>
        </div>
      </Section>

      <Section id="sdg7" tone="peach" decorated={false}>
        <SectionHeader
          eyebrow="Affordable and clean energy · SDG 7"
          title="Working toward 2030"
          aside="With your support, together we work toward the UN Sustainable Development Goal 7 targets."
        />
        <FeatureGrid items={SDG_TARGETS} min={280} />
      </Section>

      <Section tone="plain">
        <Heading>Our Impact</Heading>
        <CardGrid min={300}>
          {IMPACT.map((item) => (
            <MediaCard
              key={item.title}
              as="article"
              ratio="16/9"
              density="roomy"
              image={item.image}
              alt={item.alt}
              credit={item.credit}
              title={item.title}
            >
              <p>{item.text}</p>
            </MediaCard>
          ))}
        </CardGrid>
      </Section>

      <Section tone="mint" decorated={false} innerClassName={styles.governance}>
        <div className={styles.governanceBlock}>
          <Heading>Governance</Heading>
          <CredentialCards />
        </div>
        <div className={styles.reporting}>
          <h2 className={styles.reportingTitle}>Reporting</h2>
          <p className={styles.reportingText}>
            We report project-level and portfolio-level metrics — generation, emissions avoided, land productivity and community impact.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="The calculation" title="How credits are calculated" />
        <NumberedList items={CALCULATION_STEPS} gap={32} size="lg" titleAs="h3" />
      </Section>

      <Section tone="peach" decorated={false}>
        <SectionHeader eyebrow="Why it matters" title="What credits and reporting give you" />
        <FeatureGrid items={WHY_IT_MATTERS} min={280} />
      </Section>

      <Section id="faq">
        <SectionHeader eyebrow="FAQ" title="Carbon credit questions" />
        <FaqList items={CARBON_FAQ} />
      </Section>

      <CtaBand heading="Talk to us about carbon credits and impact" />
    </>
  );
}
