import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand } from '@/components/common/CtaBand';
import { FaqList } from '@/components/common/FaqList';
import { Section } from '@/components/common/Section';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Heading } from '@/components/ui/Typography';
import { PORTFOLIO } from '@/constants/portfolio';
import { STORY_IMAGES } from '@/constants/projectDetails';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { imageUrl } from '@/utils/assets';
import { cn } from '@/utils/cn';
import { Installations, LandmarkProjects, toInstallations } from './CategoryParts';
import { CATEGORY_CONTENT, WHY_US, type SolarCategory } from './data';
import styles from './CategoryPage.module.css';

const num = (i: number) => String(i + 1).padStart(2, '0');

/** Solar category page (industrial, office or entire land), opened from a project's Featured Stories. */
export default function CategoryPage({ category }: { category: SolarCategory }) {
  const c = CATEGORY_CONTENT[category];
  useDocumentTitle(c.title);
  const installations = useMemo(
    () => toInstallations(PORTFOLIO.filter((p) => p.category === c.projectKey), c),
    [c],
  );
  const columns = [
    { title: 'Why Marvel Green Energy', items: WHY_US, dark: true },
    { title: 'Our offerings', items: c.offer, dark: false },
    { title: 'Benefits', items: c.benefits, dark: false },
  ];

  return (
    <>
      <section className={styles.hero}>
        <img src={imageUrl(STORY_IMAGES[c.heroImage])} alt="" className={styles.heroImage} decoding="async" />
        <div aria-hidden="true" className={styles.heroShade} />
        <div className={styles.heroInner}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link to={ROUTES.home}>Home</Link>
            <span aria-hidden="true">›</span>
            <Link to={ROUTES.solar}>Solar Power Generation</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{c.title}</span>
          </nav>
          <div className={styles.heroContent}>
            <span className={styles.heroEyebrow}>{c.eyebrow}</span>
            <h1 className={styles.heroTitle}>{c.title}</h1>
            <p className={styles.heroLead}>{c.lead}</p>
            <div className={styles.heroActions}>
              <ButtonLink to={ROUTES.contact}>{c.cta}</ButtonLink>
              <ButtonLink to="#installations" variant="accent">
                View our installations
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <Section tone="plain">
        <div className={styles.intro}>
          <Heading className={styles.introTitle}>{c.introTitle}</Heading>
          <div className={styles.introText}>
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <section className={styles.flush}>
        <div className={cn('container', styles.columns)}>
          {columns.map((col) => (
            <article key={col.title} className={cn(styles.column, col.dark && styles.columnDark)}>
              <h3 className={styles.columnTitle}>{col.title}</h3>
              <ul className={styles.columnList}>
                {col.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <Section tone="dark">
        <div className={styles.howHead}>
          <Eyebrow>How it works</Eyebrow>
          <Heading>{c.howTitle}</Heading>
        </div>
        <ol className={styles.how}>
          {c.how.map(([title, text], i) => (
            <li key={title}>
              <span className={styles.howNumber}>{num(i)}</span>
              <h3 className={styles.howTitle}>{title}</h3>
              <p className={styles.howText}>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="plain">
        <div className={styles.typesHead}>
          <Eyebrow className={styles.typesEyebrow}>{c.typesEyebrow}</Eyebrow>
          <Heading>{c.typesTitle}</Heading>
        </div>
        <div className={styles.types}>
          {c.types.map(([title, text], i) => (
            <article key={title} className={styles.type}>
              <span className={styles.typeNumber}>{num(i)}</span>
              <h3 className={styles.typeTitle}>{title}</h3>
              <p className={styles.typeText}>{text}</p>
            </article>
          ))}
        </div>
        <div className={styles.needs}>
          <h3 className={styles.needsTitle}>What we need from your site</h3>
          <ul className={styles.needsList}>
            {c.needs.map((need) => (
              <li key={need}>
                <span aria-hidden="true" className={styles.tick}>
                  ✓
                </span>
                <span>{need}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section className={styles.flush}>
        <div className="container">
          <Link to={ROUTES.battery} className={styles.storage}>
            <div className={styles.storageText}>
              <span className={styles.storageEyebrow}>Battery Storage</span>
              <span className={styles.storageLine}>{c.storage}</span>
            </div>
            <span className={styles.storageLink}>Know more ›</span>
          </Link>
        </div>
      </section>

      <Section tone="mint" decorated={false}>
        <Heading className={styles.noBalance}>Landmark projects</Heading>
        <LandmarkProjects installations={installations} />
      </Section>

      <Section id="installations" tone="plain" innerClassName={styles.gap28}>
        <Heading className={styles.noBalance}>View our installations</Heading>
        <Installations installations={installations} segLabel={c.segLabel} />
      </Section>

      <Section tone="peach" decorated={false}>
        <div className={styles.faq}>
          <div className={styles.faqHead}>
            <Eyebrow>FAQ</Eyebrow>
            <Heading>Questions about {c.short}</Heading>
          </div>
          <div className={styles.faqList}>
            <FaqList items={c.faq.map(([question, answer]) => ({ question, answer }))} divider="strong" />
          </div>
        </div>
      </Section>

      <CtaBand heading={c.ctaHeading} label="Talk to us ›" />
    </>
  );
}
