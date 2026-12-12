import { Link } from 'react-router-dom';
import heroImage from '@/assets/images/site/kamuthi.webp';
import { CardGrid } from '@/components/common/CardGrid';
import { CredentialCards } from '@/components/common/CredentialCards';
import { CtaBand } from '@/components/common/CtaBand';
import { FeatureGrid } from '@/components/common/FeatureGrid';
import { FlowDiagram } from '@/components/common/FlowDiagram';
import { Hero } from '@/components/common/Hero';
import { MediaCard } from '@/components/common/MediaCard';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SplitIntro } from '@/components/common/SplitIntro';
import { ButtonLink } from '@/components/ui/Button';
import { PullQuote } from '@/components/ui/PullQuote';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { COMPANY } from '@/constants/contact';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BENEFITS, ENERGY_SOURCES, LIFECYCLE_FLOW, VALUES, WHAT_WE_DO } from './data';
import styles from './AboutPage.module.css';

export default function AboutPage() {
  useDocumentTitle('About Us');

  return (
    <>
      <Hero
        wide
        image={heroImage}
        eyebrow="About Marvel Green Energy"
        title="A single partner across the renewable energy value chain"
        lead="Marvel Green Energy combines engineering excellence, capital, and market access to move clean energy projects from land to grid — and to support asset owners as they buy, sell and finance them."
        actions={
          <>
            <ButtonLink to={ROUTES.contact}>Contact Us ›</ButtonLink>
            <ButtonLink to="#values" variant="accent">
              Our values
            </ButtonLink>
          </>
        }
      />

      <Section tone="plain">
        <SplitIntro spacing="even" eyebrow="Our Mission" title="Engineer, own and trade the infrastructure of the energy transition">
          <p>
            We build bankable renewable energy projects that work for landowners, businesses, utilities and investors alike — from
            feasibility through EPC, operations and, when the time comes, asset transactions.
          </p>
          <p>
            We serve industries, utilities, governments, data centers and agricultural enterprises with technology-led solutions across
            utility-scale solar, C&amp;I, agrivoltaics and battery storage.
          </p>
        </SplitIntro>
        <FlowDiagram
          heading="From first survey to the long term"
          label="Projects move from feasibility to engineering, procurement and construction, then operations, and finally asset transactions"
          columns={LIFECYCLE_FLOW}
        />
      </Section>

      <Section id="who-we-are" tone="peach">
        <SplitIntro spacing="wide" eyebrow="Who we are" title="A renewable energy aggregator with a mission of 100% sustainable goals">
          <p>
            We bring buyers and sellers together to join our green energy mission, and offer economic benefits to corporates and
            individuals through value-added services.
          </p>
          <p>
            Marvel Green Energy is committed to protecting nature by fighting climate change. Our primary objective is green and clean
            energy power distribution: harnessing renewable energy and contributing to energy conservation.
          </p>
          <p>
            The company is managed by a team of qualified professionals focused on promoting non-conventional energy: solar, wind and
            bioenergy.
          </p>
          <PullQuote>“Let’s go with Marvel Green Energy to protect the next generation.”</PullQuote>
        </SplitIntro>
      </Section>

      <Section id="energy-sources">
        <SectionHeader
          eyebrow="Renewable energy sources"
          title="Electricity from green energy"
          aside="We supply green electricity from solar, wind and bioenergy, and aim to cut CO₂ emissions by switching to renewable sources."
        />
        <CardGrid min={300}>
          {ENERGY_SOURCES.map((source) => (
            <MediaCard
              key={source.title}
              as="article"
              ratio="16/10"
              density="roomy"
              surface="soft"
              bordered={false}
              image={source.image}
              alt={source.alt}
              credit={source.credit}
              title={source.title}
            >
              <p>{source.text}</p>
            </MediaCard>
          ))}
        </CardGrid>
      </Section>

      <Section id="why-us" tone="dark">
        <div className={styles.whyHead}>
          <div className={styles.whyTitle}>
            <Eyebrow>Why Marvel Green Energy?</Eyebrow>
            <Heading>Clean power that also saves money</Heading>
            <p className={styles.whyText}>
              Our platform is effective, affordable and efficient. Joining our renewable energy mission supports the environment and
              lowers energy costs.
            </p>
          </div>
          <div className={styles.savings}>
            <span className={styles.savingsFigure}>30%+</span>
            <span className={styles.savingsNote}>Energy cost savings possible with renewable energy</span>
          </div>
        </div>
        <CardGrid min={250} gap={12}>
          {BENEFITS.map((benefit) => (
            <article key={benefit.title} className={styles.benefit}>
              <h3 className={styles.benefitTitle}>{benefit.title}</h3>
              <p className={styles.benefitText}>{benefit.text}</p>
            </article>
          ))}
        </CardGrid>
      </Section>

      <Section id="values" tone="mint" gap="lg">
        <SectionHeader eyebrow="Our Values" title="What we hold ourselves to" />
        <FeatureGrid items={VALUES} min={320} surface="outlined" />
      </Section>

      <section id="careers" className={styles.careers}>
        <div className="container">
          <div className={styles.careersRow}>
            <Heading className={styles.careersTitle}>Careers</Heading>
            <div className={styles.careersBody}>
              <p>
                We’re growing the team engineering, financing and operating the next generation of renewable energy infrastructure —
                across development, EPC, asset management and transactions.
              </p>
              <p>
                Open roles will be listed here as they become available. In the meantime, reach out through our{' '}
                <Link to={ROUTES.contact}>contact page</Link> if you’d like to be considered for future opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section id="what-we-do" tone="peach">
        <SectionHeader eyebrow="What we do" title="Five things, one company" />
        <FeatureGrid items={WHAT_WE_DO} min={220} />
      </Section>

      <Section id="certifications">
        <SectionHeader eyebrow="Certifications" title="Standards we work to" />
        <CredentialCards size="lg" />
      </Section>

      <Section id="office" tone="mint">
        <SectionHeader eyebrow="Where to find us" title="Headquartered in Chennai" />
        <div className={styles.office}>
          <div className={styles.officeColumn}>
            <span className={styles.officeLabel}>Registered office</span>
            <p className={styles.officeName}>{COMPANY.legalName}</p>
            <p className={styles.officeAddress}>
              {COMPANY.officeLines[0]}
              <br />
              {COMPANY.officeLines[1]}
            </p>
          </div>
          <div className={styles.officeColumn}>
            <span className={styles.officeLabel}>Phone</span>
            {COMPANY.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className={styles.officeLink}>
                {phone.display}
              </a>
            ))}
          </div>
          <div className={styles.officeColumn}>
            <span className={styles.officeLabel}>Email</span>
            {Object.values(COMPANY.emails).map((email) => (
              <a key={email} href={`mailto:${email}`} className={styles.officeLink}>
                {email}
              </a>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        heading="Let’s build your clean energy project"
        text="Talk to our engineers and investment advisors about your site, portfolio or asset transaction."
      />
    </>
  );
}
