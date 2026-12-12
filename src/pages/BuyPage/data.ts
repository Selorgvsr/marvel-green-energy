import piDC from '@/assets/images/site/piDC.webp';
import ripon from '@/assets/images/site/ripon.webp';
import somatheeram from '@/assets/images/site/somatheeram.webp';
import itpl from '@/assets/images/site/itpl.webp';
import nflv from '@/assets/images/site/nflv.webp';
import type { FlowNode } from '@/components/common/FlowDiagram';
import type { NumberedItem } from '@/components/common/NumberedList';
import type { Step } from '@/components/common/StepList';
import type { IconName } from '@/components/ui/Icon';
import type { FeatureItem, SectionTone } from '@/types';

export const BUY_OPTIONS: Array<{ id: string; icon: IconName; title: string; subtitle?: string; text: string }> = [
  { id: 'captive-power', icon: 'factory', title: 'Captive Power', text: 'Dedicated clean power for your own operations.' },
  { id: 'csr', icon: 'users', title: 'CSR', subtitle: 'Corporate Social Responsibility', text: 'Fund and support clean energy as part of your CSR commitments.' },
  { id: 'reo', icon: 'document', title: 'REO', subtitle: 'Renewable Energy Obligation', text: 'Meet your renewable energy obligation with verified solar power.' },
];

export interface BuyModel {
  id: string;
  tone: SectionTone;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  steps: NumberedItem[];
  bestFor: string[];
  benefits: string[];
  footnote?: { before: string; link: string };
}

export const BUY_MODELS: BuyModel[] = [
  {
    id: 'captive-power',
    tone: 'peach',
    eyebrow: '01 · Captive Power',
    title: 'Clean power dedicated to your own operations',
    paragraphs: [
      'With Captive Power, the solar power you buy is used by your own facilities. We generate it, store it in battery storage, and supply it to your sites.',
      'Power reaches you through the government grid, or directly in battery storage containers delivered to your site, so supply is not limited to daylight hours.',
    ],
    steps: [
      { title: 'Assess your demand', text: 'We review your consumption, your sites and the hours you need power.' },
      { title: 'Plan supply', text: 'Together we set capacity, storage and the delivery route: grid or containers.' },
      { title: 'Agreement', text: 'Terms and start date are agreed with you directly.' },
      { title: 'Supply and reporting', text: 'Power is supplied, with regular reports on units supplied.' },
    ],
    bestFor: ['Data Centers', 'Factories & Industries', 'Offices & IT Buildings', 'Hotels & Resorts', 'Government Bodies'],
    benefits: [
      'A dedicated supply of clean power for your operations',
      'Stored solar power available beyond daylight hours',
      'Delivery through the grid or in battery storage containers',
    ],
  },
  {
    id: 'csr',
    tone: 'white',
    eyebrow: '02 · CSR',
    title: 'Clean energy as part of your CSR commitments',
    paragraphs: [
      'Corporate Social Responsibility (CSR) is a company’s commitment to operate in a way that is economically, socially and environmentally sustainable: profit, people and planet.',
      'Supporting clean energy generation is a direct way to act on the planet part of that commitment, with impact you can measure and report.',
    ],
    steps: [
      { title: 'Define your goals', text: 'Share your CSR commitments and what you want to achieve.' },
      { title: 'Choose where to support', text: 'Support solar generation from our projects, from industrial rooftops to agrivoltaic farms.' },
      { title: 'Agreement', text: 'Terms are agreed with you directly.' },
      { title: 'Impact reporting', text: 'We report generation, emissions avoided, land productivity and community impact.' },
    ],
    bestFor: ['Companies with CSR commitments', 'Organisations with sustainability goals', 'Large businesses'],
    benefits: ['Support for real, operating solar projects', 'A contribution to affordable and clean energy (SDG 7)'],
    footnote: { before: 'Read more about ', link: 'CSR and the triple bottom line ›' },
  },
  {
    id: 'reo',
    tone: 'mint',
    eyebrow: '03 · REO',
    title: 'Meet your Renewable Energy Obligation',
    paragraphs: [
      'A Renewable Energy Obligation (REO), also called Renewable Purchase Obligation (RPO), requires obligated entities to source a set share of the electricity they consume from renewable sources.',
      'We supply verified solar power to support you in meeting your obligation and its compliance requirements.',
    ],
    steps: [
      { title: 'Confirm your obligation', text: 'Tell us the share of solar power you need to source.' },
      { title: 'Plan supply', text: 'We plan the supply needed to meet your obligation over the period.' },
      { title: 'Agreement', text: 'Terms are agreed with you directly.' },
      { title: 'Supply and records', text: 'Power is supplied with verified records you can use for compliance.' },
    ],
    bestFor: ['Obligated entities', 'Large electricity consumers', 'Data Centers', 'Factories & Industries'],
    benefits: [
      'Verified solar power from our projects',
      'Solar power supply from one partner',
      'Records of renewable power supplied for compliance reporting',
      'Support from our team through the compliance cycle',
    ],
    footnote: { before: 'See the ', link: 'RPO requirements ›' },
  },
];

export const BUYER_TYPES = [
  { label: 'Data Centers', image: piDC, alt: 'Data center building', credit: 'Photo: PiDatacenters · CC BY-SA 4.0 (Wikimedia Commons)' },
  { label: 'Government Bodies', image: ripon, alt: 'Ripon Building, Chennai', credit: 'Photo: PlaneMad · CC BY-SA 2.5 (Wikimedia Commons)' },
  { label: 'Hotels & Resorts', image: somatheeram, alt: 'Hotel or resort', credit: 'Photo: JibinCJoy · CC BY-SA 4.0 (Wikimedia Commons)' },
  { label: 'Offices & IT Buildings', image: itpl, alt: 'Office / IT campus', credit: 'Photo: Rameshng · CC BY-SA 3.0 (Wikimedia Commons)' },
  { label: 'Factories & Industries, etc.', image: nflv, alt: 'Factory and industrial buildings', credit: 'Photo: Natfert · CC BY 3.0 (Wikimedia Commons)' },
];

export const BUYING_STEPS: Step[] = [
  { icon: 'mail', title: 'Submit an enquiry', text: 'Tell us who you are, what you need and where.' },
  { icon: 'phone', title: 'Support contacts you', text: 'Our support team reviews your enquiry.' },
  { icon: 'document', title: 'Proposal & agreement', text: 'Terms are agreed with you directly.' },
];

export const WAYS_TO_BUY: FeatureItem[] = [
  { icon: 'plug', title: 'From your power supplier', text: 'Buy renewable electricity directly from your existing power supplier.' },
  { icon: 'sun', title: 'From an independent clean power generator', text: 'Contract renewable power directly from an independent generator.' },
  { icon: 'award', title: 'Through renewable energy certificates', text: 'Buy certificates that represent renewable electricity generated on your behalf.' },
];

export const WHY_BUY: FeatureItem[] = [
  { icon: 'battery', title: 'Stored, not just generated', text: 'Power is stored in battery storage before it is supplied, so it is available when your operations need it.' },
  { icon: 'pylon', title: 'Delivered your way', text: 'Through the government grid, or directly to your site in battery storage containers.' },
  { icon: 'pin', title: 'From a real portfolio', text: 'Supply comes from our own solar projects across industrial buildings, office buildings, open land and agrivoltaics.' },
];

export const DELIVERY_FLOW: FlowNode[][] = [
  [{ icon: 'sun', title: 'Our solar plants', caption: 'Generated across India' }],
  [{ icon: 'battery', title: 'Battery storage', caption: 'Stored for the hours you need it', dark: true, iconTone: 'orange' }],
  [
    { icon: 'pylon', title: 'Through the state grid', caption: 'Open access, you keep your connection', iconTone: 'amber' },
    { icon: 'plug', title: 'Over a direct line', caption: 'A dedicated line to your site' },
  ],
  [{ icon: 'office', title: 'Your operations', caption: 'Clean power when you need it', iconTone: 'amber' }],
];

export const ENQUIRY_DETAILS: FeatureItem[] = [
  {
    icon: 'office',
    title: 'Your organisation',
    text: 'Company name, buyer type (Data Center, Government Body, Hotel & Resort, Office / IT Building, Factory & Industry) and location.',
  },
  { icon: 'layers', title: 'Buying model', text: 'Whether you are buying as Captive Power, for CSR or to meet an REO.' },
  { icon: 'gauge', title: 'Requirement / capacity', text: 'The capacity or energy you need, and where it should be delivered.' },
  { icon: 'phone', title: 'Contact details', text: 'Full name, email and phone, so our support team can reach you.' },
];
