import type { EnquiryErrors, EnquiryForm, RequiredEnquiryField } from '@/types/enquiry';

/** Required fields in the order they appear on the form (used to focus the first error). */
export const REQUIRED_ENQUIRY_FIELDS: RequiredEnquiryField[] = ['inquiryType', 'name', 'company', 'email', 'phone', 'consent'];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validates the enquiry form with the messages from the design. */
export function validateEnquiry(form: EnquiryForm): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!form.inquiryType) errors.inquiryType = 'Choose an inquiry type.';
  if (!form.name.trim()) errors.name = 'Enter your full name.';
  if (!form.company.trim()) errors.company = 'Enter your company name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(form.email.trim())) errors.email = 'Enter a valid email address, like name@company.com.';
  if (!form.phone.trim()) errors.phone = 'Enter your phone number.';
  else if (form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a valid phone number.';
  if (!form.consent) errors.consent = 'Please confirm consent so we can respond.';
  return errors;
}
