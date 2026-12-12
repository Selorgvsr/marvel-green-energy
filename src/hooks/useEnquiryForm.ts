import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { submitEnquiry } from '@/services/enquiryService';
import type { EnquiryErrors, EnquiryForm, InquiryType } from '@/types/enquiry';
import { REQUIRED_ENQUIRY_FIELDS, validateEnquiry } from '@/utils/validation';

const EMPTY: EnquiryForm = {
  inquiryType: '',
  buyerType: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  requirement: '',
  message: '',
  consent: false,
};

/** Moves focus once React has rendered the target (error field or confirmation). */
function focusSoon(id: string) {
  window.setTimeout(() => document.getElementById(id)?.focus(), 30);
}

/**
 * State and handlers for the Contact page enquiry form.
 * `preset` preselects the inquiry type (from `?type=buy|sell`).
 */
export function useEnquiryForm(preset: InquiryType) {
  const [form, setForm] = useState<EnquiryForm>({ ...EMPTY, inquiryType: preset });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [reference, setReference] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Follow the URL if the user arrives from another page's "Contact" link.
  useEffect(() => {
    if (preset) setForm((f) => ({ ...f, inquiryType: preset }));
  }, [preset]);

  const onField = useCallback((e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: undefined }));
  }, []);

  const onConsent = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    setForm((f) => ({ ...f, consent: checked }));
    setErrors((errs) => ({ ...errs, consent: undefined }));
  }, []);

  const onSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const found = validateEnquiry(form);
      const first = REQUIRED_ENQUIRY_FIELDS.find((key) => found[key]);
      if (first) {
        setErrors(found);
        focusSoon(`f-${first}`);
        return;
      }
      setSubmitting(true);
      try {
        const receipt = await submitEnquiry(form);
        setErrors({});
        setReference(receipt.reference);
        focusSoon('enquiry-confirmation');
      } finally {
        setSubmitting(false);
      }
    },
    [form],
  );

  const reset = useCallback(() => {
    setForm({ ...EMPTY, inquiryType: preset });
    setErrors({});
    setReference('');
  }, [preset]);

  const errorCount = REQUIRED_ENQUIRY_FIELDS.filter((key) => errors[key]).length;

  return { form, errors, errorCount, reference, submitted: reference !== '', submitting, onField, onConsent, onSubmit, reset };
}
