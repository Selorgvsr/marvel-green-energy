import { Link } from 'react-router-dom';
import aston115 from '@/assets/images/solar/aston115.webp';
import sustain from '@/assets/images/solar/sustain.webp';
import highlandsAgri from '@/assets/images/drawings/highlands-agri-solar-1.webp';
import gridBattery from '@/assets/images/drawings/grid-battery-project-1.webp';
import piDC from '@/assets/images/site/piDC.webp';
import ripon from '@/assets/images/site/ripon.webp';
import somatheeram from '@/assets/images/site/somatheeram.webp';
import itpl from '@/assets/images/site/itpl.webp';
import nflv from '@/assets/images/site/nflv.webp';
import type { FlowNode } from '@/components/common/FlowDiagram';
import type { Step } from '@/components/common/StepList';
import type { IconName } from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import type { FaqItem, FeatureItem, Project } from '@/types';

export const POWER_FLOW: FlowNode[][] = [
  [{ icon: 'sun', title: 'Sunlight', caption: 'Clean energy from the sun' }],
  [{ icon: 'solarPanel', title: 'Solar plants', caption: 'Roofs, open land and farms', iconTone: 'amber' }],
  [{ icon: 'battery', title: 'Battery storage', caption: 'Holds power for the hours it is needed', dark: true, iconTone: 'orange' }],
  [
    { icon: 'pylon', title: 'Government grid', caption: 'Supplied to the state grid', iconTone: 'amber' },
    { icon: 'office', title: 'Direct to clients', caption: 'Data centres, industries and businesses' },
  ],
];

export const PROCESS_STEPS: Step[] = [
  { icon: 'sun', title: 'Generate', text: 'Solar power from industrial buildings, office buildings, open land and agrivoltaics.' },
  { icon: 'battery', title: 'Store', text: 'Power is stored in battery storage.' },
  { icon: 'pylon', title: 'Supply', text: 'Delivered to the government grid, or directly to clients through battery storage containers.' },
];

export const WAYS_IN: Array<{ to: string; icon: IconName; title: string; text: string }> = [
  { to: ROUTES.buy, icon: 'plug', title: 'Buy', text: 'Captive power, CSR and Renewable Energy Obligation buyers.' },
  { to: ROUTES.sell, icon: 'rupee', title: 'Sell', text: 'Solar power producers in India sell their power to us.' },
  { to: ROUTES.solar, icon: 'sun', title: 'Solar Power Generation', text: 'Industrial, office, land and agrivoltaics.' },
  { to: ROUTES.battery, icon: 'battery', title: 'Battery Storage', text: 'Stored power, delivered to the grid or directly to clients.' },
  { to: ROUTES.carbon, icon: 'leaf', title: 'Carbon Credit', text: 'Credits from solar generation, with sustainability reporting.' },
  { to: ROUTES.projects, icon: 'pin', title: 'Projects', text: 'Every project we’ve delivered.' },
];

export const BUYERS = [
  { label: 'Data Centers', image: piDC, alt: 'Data center building', credit: 'Photo: PiDatacenters · CC BY-SA 4.0 (Wikimedia Commons)' },
  { label: 'Government Bodies', image: ripon, alt: 'Ripon Building, Chennai', credit: 'Photo: PlaneMad · CC BY-SA 2.5 (Wikimedia Commons)' },
  { label: 'Hotels & Resorts', image: somatheeram, alt: 'Hotel or resort', credit: 'Photo: JibinCJoy · CC BY-SA 4.0 (Wikimedia Commons)' },
  { label: 'Offices & IT Buildings', image: itpl, alt: 'Office / IT campus', credit: 'Photo: Rameshng · CC BY-SA 3.0 (Wikimedia Commons)' },
  { label: 'Factories & Industries', image: nflv, alt: 'Factory and industrial buildings', credit: 'Photo: Natfert · CC BY 3.0 (Wikimedia Commons)' },
];

export const FEATURED_PROJECTS: Project[] = [
  { heading: 'Thoothukudi Solar Park', image: aston115, category: 'Open Land', location: 'Tamil Nadu, India', capacity: '250 MW', output: '450M kWh/yr' },
  { heading: 'Highlands Agri-Solar', image: highlandsAgri, category: 'Agrivoltaics', location: 'Maharashtra, India', capacity: '60 MW', output: '900 acres' },
  { heading: 'Automotive Plant', image: sustain, category: 'Industrial Building', location: 'Chennai, India', capacity: '2.5 MW', output: '3.8M kWh/yr' },
  { heading: 'Grid Battery Project', image: gridBattery, category: 'Battery Storage', location: 'Gujarat, India', capacity: '100 MW', output: '400 MWh' },
];

export const WHY_US: FeatureItem[] = [
  { icon: 'layers', title: 'Generation and storage in one place', text: 'We generate solar power and store it in battery storage, so supply is not limited to daylight hours.' },
  { icon: 'pylon', title: 'Two ways to receive power', text: 'Stored power is supplied to the government grid or delivered directly to clients in battery storage containers.' },
  { icon: 'solarPanel', title: 'Four ways to generate', text: 'Industrial buildings, office buildings, open land and agrivoltaics: we generate where it fits best.' },
  { icon: 'growth', title: 'A route to market for producers', text: 'Solar power producing companies in India can sell their power to Marvel Green Energy. We add value and sell it to our buyers.' },
  { icon: 'shieldCheck', title: 'Engineering-led and certified', text: 'ISO 9001 quality and ISO 14001 environmental management, with a safety-first culture on every site.' },
];

export const HOME_FAQ: FaqItem[] = [
  {
    question: 'What does Marvel Green Energy do?',
    answer: 'We generate solar power, store it in battery storage, and supply it to data centers, industries, government bodies and large businesses.',
  },
  {
    question: 'Who can buy solar power from you?',
    answer:
      'Data centers, government bodies, hotels and resorts, offices and IT buildings, and factories and industries. Organisations buy as Captive Power, for CSR, or to meet a Renewable Energy Obligation (REO).',
  },
  {
    question: 'Can my company sell solar power to you?',
    answer: (
      <>
        Yes. Solar power producing companies in India can sell their power to Marvel Green Energy. See the{' '}
        <Link to={ROUTES.sell}>Sell page</Link>.
      </>
    ),
  },
  {
    question: 'How is the power delivered?',
    answer: 'Stored solar power is supplied to the government grid, or delivered directly to clients through battery storage containers.',
  },
  {
    question: 'How do I get started?',
    answer: (
      <>
        Submit an enquiry on the <Link to={ROUTES.contact}>Contact Us page</Link>. Our support team will contact you.
      </>
    ),
  },
];
