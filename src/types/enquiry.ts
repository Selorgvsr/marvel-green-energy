export type InquiryType = '' | 'buy' | 'sell';

export interface EnquiryForm {
  inquiryType: InquiryType;
  buyerType: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  requirement: string;
  message: string;
  consent: boolean;
}

export type RequiredEnquiryField = 'inquiryType' | 'name' | 'company' | 'email' | 'phone' | 'consent';

export type EnquiryErrors = Partial<Record<RequiredEnquiryField, string>>;

export interface EnquiryReceipt {
  /** Support ticket reference shown to the user, e.g. "ENQ-482913". */
  reference: string;
}
