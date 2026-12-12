import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Typography';
import styles from './LegalDocument.module.css';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: ReactNode[];
}

interface LegalDocumentProps {
  title: string;
  updated: string;
  image: { src: string; alt: string; credit: string };
  sections: LegalSection[];
}

const num = (i: number) => String(i + 1).padStart(2, '0');

/** Layout shared by the Terms and Privacy pages: header band, section index and numbered sections. */
export function LegalDocument({ title, updated, image, sections }: LegalDocumentProps) {
  return (
    <>
      <section className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <div className={styles.headerText}>
            <Eyebrow>Legal</Eyebrow>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.updated}>Last updated: {updated}</p>
          </div>
          <div className={styles.headerMedia}>
            <figure className={styles.figure}>
              <img src={image.src} alt={image.alt} decoding="async" />
              <figcaption className={styles.credit}>{image.credit}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.bodyInner}`}>
          <nav aria-label="Sections" className={styles.toc}>
            <span className={styles.tocLabel}>On this page</span>
            {sections.map((section, i) => (
              <a key={section.id} href={`#${section.id}`} className={styles.tocLink}>
                <span className={styles.tocNumber}>{num(i)}</span>
                {section.title}
              </a>
            ))}
          </nav>
          <article className={styles.article}>
            {sections.map((section, i) => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>{num(i)}</span>
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
