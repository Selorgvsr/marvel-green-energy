import heroImage from '@/assets/images/solar/dmAnand.webp';
import { CardGrid } from '@/components/common/CardGrid';
import { CtaBand } from '@/components/common/CtaBand';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { FlowDiagram } from '@/components/common/FlowDiagram';
import { Hero } from '@/components/common/Hero';
import { BulletList, InfoPanel, PanelRow, PillList } from '@/components/common/Lists';
import { MediaCard } from '@/components/common/MediaCard';
import { NumberedList } from '@/components/common/NumberedList';
import { OptionCard } from '@/components/common/OptionCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SplitIntro } from '@/components/common/SplitIntro';
import { StepList } from '@/components/common/StepList';
import { ButtonLink } from '@/components/ui/Button';
import { contactRoute } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BUY_MODELS, BUY_OPTIONS, BUYER_TYPES, BUYING_STEPS, DELIVERY_FLOW, ENQUIRY_DETAILS, WAYS_TO_BUY, WHY_BUY } from './data';
import styles from './BuyPage.module.css';

export default function BuyPage() {
  useDocumentTitle('Buy');

  return (
    <>
      <Hero
        image={heroImage}
        eyebrow="Buy · Clean Solar Power"
        title="Buy solar power built for your operations"
        lead="Marvel Green Energy supplies stored solar power to organizations that need dependable, clean electricity at scale."
        actions={<ButtonLink to={contactRoute('buy')}>Submit an enquiry ›</ButtonLink>}
      />

      <Section tone="plain" gap="lg">
        <SectionHeader eyebrow="Buyers as" title="Three ways to buy" />
        <CardGrid min={300}>
          {BUY_OPTIONS.map((option, i) => (
            <OptionCard
              key={option.id}
              icon={option.icon}
              index={i + 1}
              title={option.title}
              subtitle={option.subtitle}
              link={{ to: `#${option.id}`, label: 'Learn more ›' }}
            >
              {option.text}
            </OptionCard>
          ))}
        </CardGrid>
      </Section>

      {BUY_MODELS.map((model) => (
        <Section key={model.id} id={model.id} tone={model.tone}>
          <SplitIntro eyebrow={model.eyebrow} title={model.title}>
            {model.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </SplitIntro>
          <NumberedList heading="How it works" items={model.steps} />
          <PanelRow>
            <InfoPanel title="Best for">
              <PillList items={model.bestFor} />
            </InfoPanel>
            <InfoPanel title="What you get">
              <BulletList items={model.benefits} />
            </InfoPanel>
          </PanelRow>
          {model.footnote && (
            <p className={styles.footnote}>
              {model.footnote.before}
              <a href="#rpo-csr" className={styles.footnoteLink}>
                {model.footnote.link}
              </a>
            </p>
          )}
        </Section>
      ))}

      <Section gap="lg">
        <SectionHeader eyebrow="Our Buyers" title="Who we supply" />
        <CardGrid as="ul" min={200}>
          {BUYER_TYPES.map((buyer) => (
            <MediaCard key={buyer.label} image={buyer.image} alt={buyer.alt} credit={buyer.credit} title={buyer.label} />
          ))}
        </CardGrid>
      </Section>

      <Section tone="peach" gap="lg">
        <SectionHeader eyebrow="How Buying Works" title="Submit an enquiry → Support contacts you → Proposal & agreement" />
        <StepList steps={BUYING_STEPS} min={260} />
      </Section>

      <Section id="ways-to-buy">
        <SectionHeader eyebrow="Ways to buy" title="Three ways to buy renewable electricity" aside="You can buy clean power in any of these ways." />
        <FeatureGrid items={WAYS_TO_BUY} min={280} />
      </Section>

      <Section tone="mint">
        <SectionHeader eyebrow="Why buy from us" title="Dependable, clean electricity at scale" />
        <FeatureGrid items={WHY_BUY} />
        <FlowDiagram
          heading="How the power reaches you"
          label="Our solar plants generate power, battery storage holds it, and it reaches your operations through the state grid or a direct line"
          columns={DELIVERY_FLOW}
        />
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Before you enquire"
          title="What to share with us"
          aside="These are the details the enquiry form asks for. The more you share, the faster we can prepare a proposal."
        />
        <FeatureGrid items={ENQUIRY_DETAILS} />
      </Section>

      <CtaBand heading="Ready to buy clean solar power?" label="Submit an enquiry ›" to={contactRoute('buy')} />
    </>
  );
}
