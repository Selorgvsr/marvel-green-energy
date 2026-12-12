import image from '@/assets/images/site/rowsDirt.webp';
import { LegalDocument, type LegalSection } from '@/components/common/LegalDocument';
import { COMPANY } from '@/constants/contact';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const SUPPORT_EMAIL = <a href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: 'p1',
    title: 'Information We Collect',
    paragraphs: [
      'Information you give us through the enquiry form: name, company, email, phone, location, buyer or seller type, requirement or capacity, and your message.',
      'Technical information collected automatically when you visit, such as IP address, browser type, device information and pages viewed.',
    ],
  },
  {
    id: 'p2',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use your information to respond to your enquiry and create a support ticket, to prepare proposals and agreements you request, to operate, secure and improve the Website, and to meet legal and regulatory obligations.',
      'We do not sell your personal data.',
    ],
  },
  {
    id: 'p3',
    title: 'Cookies & Tracking Technologies',
    paragraphs: [
      'The Website uses essential cookies it needs to work, and may use analytics cookies to understand how pages are used. You can block or delete cookies in your browser settings; some features may not work without essential cookies.',
    ],
  },
  {
    id: 'p4',
    title: 'Sharing of Information',
    paragraphs: [
      'We share personal data only with service providers who support us in running the Website and our support system, under confidentiality obligations; with partners where needed to answer your enquiry; and with authorities where required by law.',
    ],
  },
  {
    id: 'p5',
    title: 'Data Security',
    paragraphs: [
      'We use reasonable technical and organisational safeguards, as required under the Information Technology Act, 2000 and its rules, to protect personal data against unauthorised access, loss or misuse. No method of transmission over the internet is completely secure.',
    ],
  },
  {
    id: 'p6',
    title: 'Your Rights & Choices',
    paragraphs: [
      'Under the Digital Personal Data Protection Act, 2023, you may request access to, correction of, or erasure of your personal data, withdraw your consent, and raise a grievance.',
      <>Email {SUPPORT_EMAIL} and we will respond within the time required by law.</>,
    ],
  },
  {
    id: 'p7',
    title: 'Data Retention',
    paragraphs: [
      'We keep enquiry data for as long as needed to handle your enquiry and any resulting business relationship, and afterwards only as long as required for legal, tax or regulatory purposes.',
    ],
  },
  {
    id: 'p8',
    title: 'Children’s Privacy',
    paragraphs: [
      'The Website is intended for businesses and organisations. We do not knowingly collect personal data from anyone under 18. If you believe a child has submitted data, contact us and we will delete it.',
    ],
  },
  {
    id: 'p9',
    title: 'Changes to This Policy',
    paragraphs: [
      'We may update this policy from time to time. The revised version takes effect when published on this page, and the “Last updated” date above will change.',
    ],
  },
  {
    id: 'p10',
    title: 'Contact Information',
    paragraphs: [
      'Questions or grievances about this policy: Marvel Green Energy Ltd, 63, L.B. Road, Adyar, Chennai 600020, Tamil Nadu, India.',
      <>
        Email {SUPPORT_EMAIL} · Phone <a href={COMPANY.phones[0].href}>{COMPANY.phones[0].display}</a>
      </>,
    ],
  },
];

export default function PrivacyPage() {
  useDocumentTitle('Privacy Policy');

  return (
    <LegalDocument
      title="Privacy Policy"
      updated="30 October 2026"
      image={{
        src: image,
        alt: 'Rows of solar panels with the electricity grid behind',
        credit: 'Photo: User: Manjunatha G, WELL Labs · CC BY-SA 4.0',
      }}
      sections={SECTIONS}
    />
  );
}
