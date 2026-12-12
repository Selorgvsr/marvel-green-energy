import { Link } from 'react-router-dom';
import heroImage from '@/assets/images/solar/wardhaArr.webp';
import { CardGrid } from '@/components/common/CardGrid';
import { Hero } from '@/components/common/Hero';
import { ProjectCard } from '@/components/common/ProjectCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { contactRoute, ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import {
  AudienceCard,
  BarCallout,
  BuyingSteps,
  CheckCallout,
  IndustryTiles,
  Legend,
  ProcessCards,
  RouteCard,
  RouteTable,
  SupplyOptionCard,
} from './BatteryParts';
import { AUDIENCES, BATTERY_PROJECTS, BUYING_STEPS, DELIVERY_ROUTES, INDUSTRIES, PROCESS, SUPPLY_OPTIONS } from './data';
import { TypicalDayChart } from './TypicalDayChart';
import styles from './BatteryPage.module.css';

export default function BatteryPage() {
  useDocumentTitle('Solar + Battery Storage Power Supply | Marvel Green Energy', {
    exact: true,
    description:
      'We store solar energy in large battery systems and supply reliable green power to the grid and directly to industries, day or night.',
  });

  return (
    <>
      <Hero
        variant="tall"
        image={heroImage}
        imagePosition="center 30%"
        eyebrow="Battery Storage"
        title="Solar Power, Stored. Delivered When You Need It."
        lead="We capture solar energy in large-scale batteries and supply it as dependable green power to the grid and directly to your business. That includes the evening peak, after the sun goes down."
        actions={
          <>
            <ButtonLink to="#grid">Supply to Grid / Utilities ›</ButtonLink>
            <ButtonLink to="#industries" variant="accent">
              Buy Power for My Business ›
            </ButtonLink>
          </>
        }
      />

      <Section id="what-we-do" tone="mint">
        <SectionHeader eyebrow="What We Do" title="Generate. Store. Deliver." />
        <ProcessCards steps={PROCESS} />
        <CheckCallout>
          You don&apos;t need to buy, install or maintain batteries. We own and operate the assets. You simply buy reliable green power.
        </CheckCallout>
      </Section>

      <Section id="why-now">
        <div className={styles.whyNow}>
          <div className={styles.whyNowCopy}>
            <Eyebrow>Why Stored Solar Power, Why Now</Eyebrow>
            <Heading>Solar Is Cost-Effective by Day. The Challenge Is the Evening Peak.</Heading>
            <p>
              Demand for electricity peaks in the evening, just as solar output drops to zero. Utilities fill the gap with expensive
              short-term market purchases. Industries pay higher peak tariffs or run costly diesel generators.
            </p>
            <p className={styles.whyNowStrong}>
              Stored solar power solves this. It turns daytime sunshine into firm, scheduled power available for the hours that
              matter.
            </p>
          </div>
          <aside className={styles.dayPanel}>
            <span className={styles.dayLabel}>A typical day</span>
            <TypicalDayChart className={styles.dayChart} />
            <Legend
              className={styles.dayLegend}
              items={[
                { kind: 'solar', label: 'Solar generation' },
                { kind: 'storedGreen', label: 'Stored power, evening' },
                { kind: 'demandLine', label: 'Electricity demand' },
              ]}
            />
          </aside>
        </div>
        <BarCallout>This is exactly the power we produce: solar energy, stored and delivered at peak.</BarCallout>
      </Section>

      <Section id="who-we-supply" tone="peach" className={styles.noTopPad}>
        <SectionHeader eyebrow="Who We Supply" title="Two ways we sell stored solar power" />
        <div className={styles.pair}>
          {AUDIENCES.map((audience) => (
            <AudienceCard key={audience.id} audience={audience} />
          ))}
        </div>
      </Section>

      <Section id="options" innerClassName={styles.gap36}>
        <SectionHeader
          eyebrow="Our Power Supply Options"
          title="Power Packages Built Around Your Demand"
          fitTitle={720}
          action={
            <Legend
              items={[
                { kind: 'direct', label: 'Direct solar' },
                { kind: 'stored', label: 'Stored power' },
                { kind: 'onDemand', label: 'On demand' },
              ]}
            />
          }
        />
        <CardGrid min={270}>
          {SUPPLY_OPTIONS.map((option, i) => (
            <SupplyOptionCard key={option.title} index={i + 1} {...option} />
          ))}
        </CardGrid>
        <p className={styles.smallNote}>Supply hours are illustrative. Each plan is set around your demand profile.</p>
      </Section>

      <Section id="delivery" tone="mint" className={styles.borderBottom}>
        <SectionHeader
          eyebrow="How Stored Power Reaches You"
          title="Two ways we deliver from battery storage"
          fitTitle={760}
          aside="Solar charges our batteries by day. In the evening and at night, the stored power reaches you in one of two ways."
        />
        <div className={styles.pair}>
          {DELIVERY_ROUTES.map((route) => (
            <RouteCard key={route.id} route={route} />
          ))}
        </div>
        <RouteTable />
        <p className={styles.regNote}>
          Approvals and charges depend on state rules and on the supply structure. We confirm them for each project with electrical and
          regulatory consultants.
        </p>
      </Section>

      <Section id="industries-we-power" tone="gradient" innerClassName={styles.gap36}>
        <SectionHeader eyebrow="Industries We Power" title="Stored solar power for every kind of demand" />
        <IndustryTiles items={INDUSTRIES} />
      </Section>

      <Section id="how-it-works" innerClassName={styles.gap44}>
        <SectionHeader
          eyebrow="How It Works for You"
          title="Start Buying Stored Solar Power in 5 Steps"
          action={
            <ButtonLink to={contactRoute('buy')} variant="dark">
              Share your demand ›
            </ButtonLink>
          }
        />
        <BuyingSteps steps={BUYING_STEPS} />
      </Section>

      <Section tone="peach" className={styles.borderTop}>
        <SectionHeader
          eyebrow="Battery Storage"
          title="Projects"
          action={
            <Link to={`${ROUTES.projects}?cat=battery`} className={styles.allLink}>
              All projects ›
            </Link>
          }
        />
        <CardGrid min={280} mode="fill">
          {BATTERY_PROJECTS.map((project) => (
            <ProjectCard key={project.heading} {...project} />
          ))}
        </CardGrid>
      </Section>

      <Section tone="dark" gap="sm" innerClassName={styles.closing}>
        <Heading>Power Your Operations With Stored Sunshine</Heading>
        <p className={styles.closingText}>
          Whether you run a utility or a factory, we can supply clean, reliable power when you need it most. Tell us your demand, and
          we&apos;ll send you a supply proposal.
        </p>
        <div className={styles.closingActions}>
          <ButtonLink to={contactRoute('buy')}>I’m a Utility / Government Buyer ›</ButtonLink>
          <ButtonLink to={contactRoute('buy')} variant="accent">
            I’m an Industry / Company ›
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
