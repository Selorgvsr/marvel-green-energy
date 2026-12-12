import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CheckboxField, FormField, SelectInput, TextArea, TextInput } from '@/components/ui/FormField';
import { ROUTES } from '@/constants/routes';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import type { InquiryType } from '@/types/enquiry';
import { BUYER_SELLER_TYPES } from './data';
import styles from './ContactPage.module.css';

const PRESET_LABEL: Record<Exclude<InquiryType, ''>, string> = { buy: 'Buy', sell: 'Sell' };

/** "Send an Enquiry" form with inline validation and an on-page confirmation. */
export function EnquiryForm({ preset }: { preset: InquiryType }) {
  const { form, errors, errorCount, reference, submitted, submitting, onField, onConsent, onSubmit, reset } = useEnquiryForm(preset);

  if (submitted) {
    return (
      <div id="enquiry-confirmation" role="status" tabIndex={-1} className={styles.confirmation}>
        <span aria-hidden="true" className={styles.confirmationIcon}>
          ✓
        </span>
        <h2 className={styles.confirmationTitle}>Thank you — your enquiry has been received.</h2>
        <p className={styles.confirmationText}>
          Your reference is <strong className={styles.reference}>{reference}</strong>. Our support team will contact you.
        </p>
        <p className={styles.muted}>Your enquiry is logged as a support ticket and handled by our support team.</p>
        <div className={styles.confirmationActions}>
          <Button variant="accent" size="base" onClick={reset}>
            Send another enquiry
          </Button>
          <Link to={ROUTES.home} className={styles.backLink}>
            Back to Home ›
          </Link>
        </div>
      </div>
    );
  }

  const showPreset = preset !== '' && form.inquiryType === preset;

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="enquiry-title" className={styles.form}>
      <div className={styles.formHead}>
        <h2 id="enquiry-title" className={styles.formTitle}>
          Send an Enquiry
        </h2>
        <p className={styles.formNote}>
          Fields marked <span className={styles.required}>*</span> are required.
        </p>
      </div>

      {errorCount > 0 && (
        <p role="alert" className={styles.alert}>
          {errorCount === 1 ? 'Please fix 1 field below.' : `Please fix ${errorCount} fields below.`}
        </p>
      )}

      <div className={styles.fields}>
        <FormField
          htmlFor="f-inquiryType"
          label="Inquiry Type"
          required
          error={errors.inquiryType}
          hint={showPreset ? `Preset from the ${PRESET_LABEL[preset as 'buy' | 'sell']} page` : undefined}
        >
          <SelectInput id="f-inquiryType" name="inquiryType" required value={form.inquiryType} onChange={onField} invalid={!!errors.inquiryType}>
            <option value="">Select…</option>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </SelectInput>
        </FormField>

        <FormField htmlFor="f-buyerType" label="Buyer / seller type">
          <SelectInput id="f-buyerType" name="buyerType" value={form.buyerType} onChange={onField}>
            <option value="">Select…</option>
            {BUYER_SELLER_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </SelectInput>
        </FormField>

        <FormField htmlFor="f-name" label="Full name" required error={errors.name}>
          <TextInput id="f-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={onField} invalid={!!errors.name} />
        </FormField>

        <FormField htmlFor="f-company" label="Company" required error={errors.company}>
          <TextInput
            id="f-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={form.company}
            onChange={onField}
            invalid={!!errors.company}
          />
        </FormField>

        <FormField htmlFor="f-email" label="Email" required error={errors.email}>
          <TextInput id="f-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onField} invalid={!!errors.email} />
        </FormField>

        <FormField htmlFor="f-phone" label="Phone" required error={errors.phone}>
          <TextInput id="f-phone" name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={onField} invalid={!!errors.phone} />
        </FormField>

        <FormField htmlFor="f-location" label="Location">
          <TextInput id="f-location" name="location" type="text" placeholder="City, state" value={form.location} onChange={onField} />
        </FormField>

        <FormField htmlFor="f-requirement" label="Requirement / capacity">
          <TextInput
            id="f-requirement"
            name="requirement"
            type="text"
            placeholder="e.g. MW, MWh or kWh/yr"
            value={form.requirement}
            onChange={onField}
          />
        </FormField>

        <FormField htmlFor="f-message" label="Message" fullWidth>
          <TextArea id="f-message" name="message" rows={5} value={form.message} onChange={onField} />
        </FormField>

        <CheckboxField
          id="f-consent"
          name="consent"
          checked={form.consent}
          onChange={onConsent}
          required
          error={errors.consent}
          label={
            <>
              I agree that Marvel Green Energy may use these details to respond to my enquiry, as described in the{' '}
              <Link to={ROUTES.privacy}>Privacy Policy</Link>.
            </>
          }
        />
      </div>

      <Button type="submit" className={styles.submit} disabled={submitting}>
        Send Enquiry ›
      </Button>
    </form>
  );
}
