import heroImage from '@/assets/images/solar/chandigarh.webp';
import { CardGrid } from '@/components/common/CardGrid';
import { CtaBand } from '@/components/common/CtaBand';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { FlowDiagram } from '@/components/common/FlowDiagram';
import { Hero } from '@/components/common/Hero';
import { BulletList } from '@/components/common/Lists';
import { MediaCard } from '@/components/common/MediaCard';
import { NumberedList } from '@/components/common/NumberedList';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { StepList } from '@/components/common/StepList';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { contactRoute } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import {
  AFTER_AGREEMENT,
  ELIGIBILITY,
  MODEL_POINTS,
  PLATFORM,
  PLATFORM_FLOW,
  PRODUCERS,
  SELL_JOURNEY,
  SELLING_STEPS,
  VALUE_STEPS,
  WHY_SELL,
} from './data';
import { SellJourney } from './SellJourney';
import styles from './SellPage.module.css';

export default function SellPage() {
  useDocumentTitle('Sell');

  return (
    <>
      <Hero
        image={heroImage}
        eyebrow="Sell · To Marvel Green Energy"
        title="Sell your solar power to us"
        lead="A route to market for solar power producing companies in India."
        actions={<ButtonLink to={contactRoute('sell')}>Start selling ›</ButtonLink>}
      />

      <Section id="our-model" tone="plain">
        <div className={styles.model}>
          <div className={styles.modelCopy}>
            <Eyebrow>Our model for sellers</Eyebrow>
            <Heading>You generate. We buy your power.</Heading>
            <p className={styles.modelText}>
              As a solar power producer, you sell the power your plant generates directly to Marvel Green Energy. You don’t need to
              find buyers, negotiate with each one, or arrange storage and delivery.
            </p>
            <p className={styles.modelText}>
              We take it from there: we store your power in battery storage, deliver it and supply it to our buyers. You focus on
              running your plant.
            </p>
            <BulletList items={MODEL_POINTS} />
          </div>
          <SellJourney steps={SELL_JOURNEY} />
        </div>
      </Section>

      <Section tone="peach">
        <SectionHeader
          eyebrow="Who Can Sell"
          title="Solar power producing companies in India"
          aside="Solar power producing companies across India can register to sell their power."
        />
      </Section>

      <Section tone="plain" gap="lg">
        <SectionHeader eyebrow="How Selling Works" title="Register → List your capacity → Deal confirmation → Agreement" />
        <StepList steps={SELLING_STEPS} />
      </Section>

      <Section id="platform" tone="mint">
        <SectionHeader
          eyebrow="A renewable energy platform"
          title="Bringing buyers and sellers together"
          aside="We buy renewable energy from power producers and sell it to corporates and individuals, adding value-added services on both sides."
        />
        <FeatureGrid items={PLATFORM} />
        <FlowDiagram
          heading="One platform, both sides"
          label="Solar parks, rooftop plants and agrivoltaic farms sell power to Marvel Green Energy, which stores and supplies it to data centres, industries, government bodies, hotels and offices"
          columns={PLATFORM_FLOW}
        />
      </Section>

      <Section>
        <SectionHeader eyebrow="Why sell with us" title="One buyer for all the power you produce" />
        <FeatureGrid items={WHY_SELL} />
      </Section>

      <Section id="eligibility" tone="peach">
        <SectionHeader
          eyebrow="Eligibility"
          title="Who can register and what you need"
          aside="Selling is open to solar power producing companies in India."
        />
        <FeatureGrid items={ELIGIBILITY} />
      </Section>

      <Section>
        <SectionHeader eyebrow="Value we add" title="What happens to your power" />
        <StepList steps={VALUE_STEPS} min={220} />
      </Section>

      <Section id="producers" tone="mint">
        <SectionHeader
          eyebrow="Producers we work with"
          title="Every kind of solar producer"
          aside="If your company produces solar power in India, you can sell it to Marvel Green Energy, whatever the size or type of plant."
        />
        <CardGrid min={220}>
          {PRODUCERS.map((producer) => (
            <MediaCard key={producer.title} as="article" bordered={false} ratio="16/10" image={producer.image} alt={producer.alt} title={producer.title}>
              <p>{producer.text}</p>
            </MediaCard>
          ))}
        </CardGrid>
      </Section>

      <Section id="after-agreement">
        <SectionHeader
          eyebrow="After the agreement"
          title="From agreement to supply"
          aside="Once the deal is confirmed and the agreement is signed, our team supports you through supply."
        />
        <NumberedList items={AFTER_AGREEMENT} />
      </Section>

      <CtaBand heading="Ready to sell your solar power?" label="Start selling ›" to={contactRoute('sell')} />
    </>
  );
}
