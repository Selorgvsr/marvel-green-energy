import aston from '@/assets/images/solar/aston.webp';
import sellAgri from '@/assets/images/drawings/sell-agri.webp';
import sellStorage from '@/assets/images/drawings/sell-storage.webp';
import type { FlowNode } from '@/components/common/FlowDiagram';
import type { NumberedItem } from '@/components/common/NumberedList';
import type { Step } from '@/components/common/StepList';
import type { FeatureItem } from '@/types';

export const MODEL_POINTS = [
  'One buyer for the power you produce',
  'No storage or delivery to manage',
  'Agreed terms, with our support team as your single point of contact',
];

export interface JourneyStep {
  actor: string;
  title: string;
  text: string;
  highlight?: boolean;
}

export const SELL_JOURNEY: JourneyStep[] = [
  { actor: 'You', title: 'Generate solar power', text: 'Your plant produces solar power as usual.' },
  { actor: 'You → Marvel Green Energy', title: 'Sell your power to us', text: 'We buy your power on agreed terms.', highlight: true },
  {
    actor: 'Marvel Green Energy',
    title: 'We add value',
    text: 'Your power is stored in battery storage and delivered through the grid or in battery storage containers.',
  },
  { actor: 'Our buyers', title: 'Your power reaches end users', text: 'Data centers, government bodies, hotels, offices and industries.' },
];

export const SELLING_STEPS: Step[] = [
  { icon: 'userPlus', title: 'Register', text: 'Tell us about your company and plant.' },
  { icon: 'gauge', title: 'List your capacity', text: 'Share the power you want to sell.' },
  { icon: 'checkCircle', title: 'Deal confirmation', text: 'We confirm the deal to buy your power.' },
  { icon: 'document', title: 'Agreement', text: 'Terms are agreed with Marvel Green Energy.' },
];

export const PLATFORM: FeatureItem[] = [
  { icon: 'rupee', title: 'We buy from producers', text: 'Power producers sell the renewable energy they generate to us.' },
  {
    icon: 'office',
    title: 'We sell to corporates and individuals',
    text: 'Buyers get reliable clean power, with improved security and safety for their homes and organisations.',
  },
  { icon: 'layers', title: 'Value-added services', text: 'We offer economic benefits to both buyers and sellers who join our green energy mission.' },
  { icon: 'leaf', title: 'Less CO₂ for the next generation', text: 'Every unit we supply replaces power that would otherwise come from fossil fuels.' },
];

export const PLATFORM_FLOW: FlowNode[][] = [
  [
    { icon: 'sun', title: 'Solar parks' },
    { icon: 'solarPanel', title: 'Rooftop plants', iconTone: 'amber' },
    { icon: 'leaf', title: 'Agrivoltaic farms' },
  ],
  [{ icon: 'battery', title: 'Marvel Green Energy', caption: 'Buys, stores, delivers and supplies', dark: true, iconTone: 'orange' }],
  [
    { icon: 'server', title: 'Data centres', iconTone: 'amber' },
    { icon: 'factory', title: 'Industries' },
    { icon: 'pylon', title: 'Government bodies', iconTone: 'amber' },
    { icon: 'office', title: 'Hotels and offices' },
  ],
];

export const WHY_SELL: FeatureItem[] = [
  { icon: 'rupee', title: 'We buy your power', text: 'Sell to Marvel Green Energy directly, without finding buyers yourself.' },
  { icon: 'battery', title: 'We add the value', text: 'We store your power in battery storage and deliver it through the grid or in battery storage containers.' },
  { icon: 'growth', title: 'One route to market', text: 'We sell to data centers, government bodies, hotels, offices and industries.' },
  { icon: 'phone', title: 'Support at every step', text: 'Our support team supports you from registration through to the agreement.' },
];

export const ELIGIBILITY: FeatureItem[] = [
  { icon: 'office', title: 'Company details', text: 'Registered company name, contact person, email and phone.' },
  { icon: 'solarPanel', title: 'Plant details', text: 'Plant location, installed capacity and grid connection.' },
  { icon: 'gauge', title: 'Capacity to offer', text: 'The power you want to sell and the period it is available for.' },
  { icon: 'document', title: 'KYC documents', text: 'Company KYC documents for review before your registration is approved.' },
];

export const VALUE_STEPS: Step[] = [
  { icon: 'rupee', title: 'We buy', text: 'We buy the solar power you produce, as agreed.' },
  { icon: 'battery', title: 'We store', text: 'Power is stored in battery storage, so it can be supplied when buyers need it.' },
  { icon: 'pylon', title: 'We deliver', text: 'Stored power goes to the government grid or directly to clients in battery storage containers.' },
  { icon: 'users', title: 'We sell', text: 'We sell it to data centers, government bodies, hotels, offices and industries.' },
];

export const PRODUCERS = [
  { title: 'Open-land solar parks', text: 'Ground-mounted plants where the whole site is used for solar.', image: aston, alt: 'Ground-mounted solar park on open land' },
  {
    title: 'Agrivoltaic farms',
    text: 'Solar on farmland shared with crops or grazing.',
    image: sellAgri,
    alt: 'Illustration: an agrivoltaic farm with crops between panel rows',
  },
  { title: 'Solar-plus-storage', text: 'Solar plants paired with battery storage.', image: sellStorage, alt: 'Illustration: a solar plant with battery storage' },
];

export const AFTER_AGREEMENT: NumberedItem[] = [
  { title: 'Agreement signed', text: 'Capacity, period and terms are confirmed.' },
  { title: 'Supply starts', text: 'We buy your power from the agreed start date, add value and supply it to our buyers.' },
  { title: 'Generation reported', text: 'Units supplied are recorded and shared with you.' },
  { title: 'Ongoing support', text: 'Our support team stays your point of contact.' },
];
