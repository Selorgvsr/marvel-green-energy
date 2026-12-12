import welspun from '@/assets/images/site/welspun.webp';
import windmill from '@/assets/images/site/windmill.webp';
import bioenergy from '@/assets/images/drawings/bioenergy.webp';
import type { FlowNode } from '@/components/common/FlowDiagram';
import type { FeatureItem } from '@/types';

export const LIFECYCLE_FLOW: FlowNode[][] = [
  [{ icon: 'search', title: 'Feasibility', caption: 'Land, sunlight and grid checks' }],
  [{ icon: 'helmet', title: 'EPC', caption: 'Engineering, procurement and construction', iconTone: 'amber' }],
  [{ icon: 'spark', title: 'Operations', caption: 'Run and maintained for decades' }],
  [{ icon: 'key', title: 'Asset transactions', caption: 'Sale or refinancing when the time comes', iconTone: 'amber' }],
];

export const ENERGY_SOURCES = [
  {
    title: 'Solar energy',
    text: 'Inexhaustible and non-polluting, solar is set to become ever more attractive this century. Panels work on light, not heat, so they generate all year round, even when it rains.',
    image: welspun,
    alt: 'Solar energy',
    credit: 'Photo: Rahultalreja11 · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    title: 'Wind energy',
    text: 'A sustainable source with far less environmental impact than burning fossil fuels, backed by a strong domestic industry and manufacturing base.',
    image: windmill,
    alt: 'Wind energy',
    credit: 'Photo: Thamizhpparithi Maari · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    title: 'Bioenergy',
    text: 'Electricity from plant and animal material such as wood, energy crops, and waste from forests, yards and farms.',
    image: bioenergy,
    alt: 'Illustration: a biogas plant on a farm',
  },
];

export const BENEFITS = [
  { title: 'Lower costs over time', text: 'Fossil and nuclear energy costs are expected to rise, while renewable costs keep falling as innovation continues.' },
  { title: 'Employment', text: 'Our renewable energy mission creates jobs, directly and indirectly.' },
  { title: 'Reliability and safety', text: 'Renewable supply brings reliability, improved security and safety to homes and organisations.' },
  { title: 'Cleaner air', text: 'Lower emissions improve the air we breathe.' },
];

export const VALUES: FeatureItem[] = [
  { icon: 'spark', title: 'Engineering-led', text: 'Bankable, optimized designs built for long-term performance, not just commissioning day.' },
  { icon: 'users', title: 'Single accountable partner', text: 'From feasibility and EPC to O&M and asset transactions, one team owns the outcome.' },
  { icon: 'leaf', title: 'Land stewardship', text: 'The land we touch — especially on agrivoltaic sites — should be healthier and more productive for it.' },
  { icon: 'shieldCheck', title: 'Safety & compliance first', text: 'Global standards applied consistently, with no shortcuts.' },
  { icon: 'users', title: 'Transparent partnerships', text: 'Clear numbers, clear timelines, clear terms for every landowner, investor and customer.' },
  { icon: 'key', title: 'Long-term ownership', text: 'We build what we’re proud to operate for decades, not just to hand off.' },
];

export const WHAT_WE_DO: FeatureItem[] = [
  { icon: 'sun', title: 'Generate', text: 'Solar power on industrial buildings, office buildings, open land, agrivoltaic farms and water.' },
  { icon: 'battery', title: 'Store', text: 'Battery storage that holds solar power until it is needed.' },
  { icon: 'pylon', title: 'Supply', text: 'Stored power to the government grid, or directly to clients in battery storage containers.' },
  { icon: 'rupee', title: 'Trade', text: 'We buy solar power from producers in India, add value and sell it to buyers.' },
];
