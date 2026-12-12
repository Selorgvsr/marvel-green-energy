import { useSearchParams } from 'react-router-dom';
import heroImage from '@/assets/images/solar/parambikulam.webp';
import officeImage from '@/assets/images/site/adyar.webp';
import { FaqList } from '@/components/common/FaqList';
import { Hero } from '@/components/common/Hero';
import { NumberedList } from '@/components/common/NumberedList';
import { Section } from '@/components/common/Section';
import { SectionHeader } from '@/components/common/SectionHeader';
import { COMPANY } from '@/constants/contact';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { InquiryType } from '@/types/enquiry';
import { CONTACT_FAQ, NEXT_STEPS } from './data';
import { EnquiryForm } from './EnquiryForm';
import styles from './ContactPage.module.css';

function presetFrom(value: string | null): InquiryType {
  const type = (value ?? '').toLowerCase();
  return type === 'buy' || type === 'sell' ? type : '';
}

export default function ContactPage() {
  useDocumentTitle('Contact Us');
  const [params] = useSearchParams();
  const preset = presetFrom(params.get('type'));

  return (
    <>
      <Hero
        variant="split"
        image={heroImage}
        eyebrow="Contact Marvel Green Energy"
        title="Let’s talk"
        lead="Whether you want to buy or sell solar power, or have a site or project in mind — tell us what you need and our support team will follow up."
      />

      <section id="enquiry" className={styles.enquiry}>
        <div className={`container ${styles.enquiryInner}`}>
          <aside className={styles.info}>
            <div className={styles.officePhoto}>
              <figure className={styles.figure}>
                <img src={officeImage} alt="Adyar, Chennai, where our office is" loading="lazy" decoding="async" />
                <figcaption className={styles.credit}>Photo: Mohan Babu V · CC BY-SA 4.0</figcaption>
              </figure>
              <p className={styles.caption}>Our office is in Adyar, Chennai.</p>
            </div>

            <h2 className={styles.infoTitle}>Contact info</h2>
            <dl className={styles.details}>
              <div className={styles.detail}>
                <dt className={styles.detailLabel}>Phone</dt>
                <dd className={styles.detailLinks}>
                  {COMPANY.phones.map((phone) => (
                    <a key={phone.href} href={phone.href}>
                      {phone.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div className={styles.detail}>
                <dt className={styles.detailLabel}>Email</dt>
                <dd className={styles.detailLinks}>
                  {Object.values(COMPANY.emails).map((email) => (
                    <a key={email} href={`mailto:${email}`}>
                      {email}
                    </a>
                  ))}
                </dd>
              </div>
              <div className={styles.detail}>
                <dt className={styles.detailLabel}>Office</dt>
                <dd className={styles.office}>
                  <span className={styles.officeName}>{COMPANY.legalName}</span>
                  <span>
                    {COMPANY.officeLines[0]}
                    <br />
                    {COMPANY.officeLines[1]}
                  </span>
                  <a href={COMPANY.osmUrl} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                    View on map ›
                  </a>
                </dd>
              </div>
            </dl>

            <div className={styles.handling}>
              <h3 className={styles.handlingTitle}>How enquiries are handled</h3>
              <p className={styles.handlingText}>Every enquiry becomes a support ticket handled by our support team.</p>
            </div>
          </aside>

          <div className={styles.formCard}>
            <EnquiryForm preset={preset} />
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader eyebrow="After you submit" title="What happens next" />
        <NumberedList items={NEXT_STEPS} gap={32} size="lg" titleAs="h3" />
      </Section>

      <Section id="faq" tone="mint" decorated={false}>
        <SectionHeader eyebrow="FAQ" title="Enquiry questions" />
        <FaqList items={CONTACT_FAQ} divider="strong" />
      </Section>
    </>
  );
}
