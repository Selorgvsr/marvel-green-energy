import { Link } from 'react-router-dom';
import type { NumberedItem } from '@/components/common/NumberedList';
import { COMPANY } from '@/constants/contact';
import { ROUTES } from '@/constants/routes';
import type { FaqItem } from '@/types';

export const BUYER_SELLER_TYPES = [
  'Captive Power',
  'CSR',
  'REO',
  'Data Center',
  'Government Body',
  'Hotel & Resort',
  'Office / IT Building',
  'Factory & Industry',
  'Solar Power Producer',
  'Other',
];

export const NEXT_STEPS: NumberedItem[] = [
  { title: 'Ticket created', text: 'Your enquiry becomes a support ticket with an ENQ reference number, shown on screen.' },
  { title: 'Review', text: 'Our support team reviews your requirement.' },
  { title: 'We contact you', text: 'The team contacts you by phone or email to discuss the details.' },
  { title: 'Proposal', text: 'For Buy and Sell enquiries, we prepare a proposal and agreement.' },
];

export const CONTACT_FAQ: FaqItem[] = [
  {
    question: 'Which Inquiry Type should I choose?',
    answer: 'Choose Buy if you want to buy solar power. Choose Sell if your company produces solar power and wants to sell it.',
  },
  {
    question: 'What is my reference number for?',
    answer: 'It identifies your enquiry as a support ticket. Quote it when you contact us about the enquiry.',
  },
  {
    question: 'Which fields are required?',
    answer:
      'Inquiry Type, full name, company, email, phone and consent. Location, requirement or capacity, and a message support a faster response.',
  },
  {
    question: 'How is my information used?',
    answer: (
      <>
        Only to respond to your enquiry and related business. See our <Link to={ROUTES.privacy}>Privacy Policy</Link>.
      </>
    ),
  },
  {
    question: 'Can I contact you directly instead?',
    answer: `Yes. Call ${COMPANY.phones[0].display} or email ${COMPANY.emails.support}.`,
  },
];
