import { Link } from 'react-router-dom';
import image from '@/assets/images/site/tel2.webp';
import { LegalDocument, type LegalSection } from '@/components/common/LegalDocument';
import { COMPANY } from '@/constants/contact';
import { ROUTES } from '@/constants/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const SECTIONS: LegalSection[] = [
  {
    id: 't1',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using marvelgreenenergy.com (the “Website”), you agree to these Terms & Conditions. If you do not agree, please do not use the Website. These terms apply to all visitors, including buyers, sellers and solar power producers who submit enquiries.',
    ],
  },
  {
    id: 't2',
    title: 'Description of Services',
    paragraphs: [
      'The Website provides information about Marvel Green Energy Ltd’s solar power generation, battery storage, supply of renewable power and carbon credit activities, and lets visitors submit enquiries to buy or sell solar power.',
      'Information on the Website is general and is not an offer, quotation or contract. Any supply or purchase arrangement is governed only by a separate written agreement signed by both parties.',
    ],
  },
  {
    id: 't3',
    title: 'Use of the Website',
    paragraphs: [
      'You agree to use the Website only for lawful purposes. You must not attempt to gain unauthorised access to the Website or its systems, introduce malicious code, interfere with its operation, or use automated means to copy its content.',
      'We may suspend access where we reasonably believe these terms have been breached.',
    ],
  },
  {
    id: 't4',
    title: 'Intellectual Property',
    paragraphs: [
      'All content on the Website, including text, graphics, photographs, logos and the Marvel Green Energy name, is owned by or licensed to Marvel Green Energy Ltd and protected under the Copyright Act, 1957 and the Trade Marks Act, 1999.',
      'You may view and print pages for your own reference. Any other reproduction requires our prior written consent.',
    ],
  },
  {
    id: 't5',
    title: 'User Submissions & Inquiries',
    paragraphs: [
      'When you submit an enquiry you confirm that the information is accurate and that you are authorised to submit it on behalf of your organisation. Enquiries are logged as support tickets and handled by our support team.',
      <>
        Submitting an enquiry does not create a binding commitment for either party. Personal data you submit is handled under our{' '}
        <Link to={ROUTES.privacy}>Privacy Policy</Link>.
      </>,
    ],
  },
  {
    id: 't6',
    title: 'Disclaimers & Limitation of Liability',
    paragraphs: [
      'The Website and its content are provided “as is”. Project figures, capacities and outputs are indicative and may change.',
      'To the fullest extent permitted by law, Marvel Green Energy Ltd is not liable for any indirect, incidental or consequential loss arising from use of, or reliance on, the Website. Nothing in these terms limits liability that cannot be limited under Indian law.',
    ],
  },
  {
    id: 't7',
    title: 'Third-Party Links',
    paragraphs: [
      'The Website may link to third-party websites, such as map providers. We do not control and are not responsible for their content, availability or privacy practices. Accessing them is at your own risk.',
    ],
  },
  {
    id: 't8',
    title: 'Governing Law & Jurisdiction',
    paragraphs: [
      'These terms are governed by the laws of India. The courts at Chennai, Tamil Nadu have exclusive jurisdiction over any dispute arising from these terms or from use of the Website.',
    ],
  },
  {
    id: 't9',
    title: 'Changes to These Terms',
    paragraphs: [
      'We may update these terms from time to time. The revised version takes effect when published on this page, and the “Last updated” date above will change. Continued use of the Website after that means you accept the revised terms.',
    ],
  },
  {
    id: 't10',
    title: 'Contact Information',
    paragraphs: [
      'Marvel Green Energy Ltd, 63, L.B. Road, Adyar, Chennai 600020, Tamil Nadu, India.',
      <>
        Email <a href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a> · Phone{' '}
        <a href={COMPANY.phones[0].href}>{COMPANY.phones[0].display}</a>
      </>,
    ],
  },
];

export default function TermsPage() {
  useDocumentTitle('Terms & Conditions');

  return (
    <LegalDocument
      title="Terms & Conditions"
      updated="30 October 2026"
      image={{ src: image, alt: 'Aerial view of a solar power plant in Telangana', credit: 'Photo: Thomas Lloyd Group · CC BY-SA 4.0' }}
      sections={SECTIONS}
    />
  );
}
