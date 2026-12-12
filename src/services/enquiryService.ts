import type { EnquiryForm, EnquiryReceipt } from '@/types/enquiry';

/**
 * Submits an enquiry and returns its support-ticket reference.
 *
 * The handoff has no backend yet, so the reference is generated in the browser, exactly as
 * the design does. Replace the body with a request to the ticketing API when it exists;
 * callers already treat this as async.
 */
export async function submitEnquiry(form: EnquiryForm): Promise<EnquiryReceipt> {
  void form;
  const reference = `ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
  return { reference };
}
