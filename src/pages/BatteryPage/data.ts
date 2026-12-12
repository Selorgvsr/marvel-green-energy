import cityRoof from '@/assets/images/site/cityRoof.webp';
import batteryStore from '@/assets/images/drawings/battery-store.webp';
import substationDeliver from '@/assets/images/drawings/substation-deliver.webp';
import elecSub from '@/assets/images/battery/elecSub.webp';
import batteryOnsite from '@/assets/images/drawings/battery-onsite.webp';
import perunad from '@/assets/images/battery/perunad.webp';
import bhadlaSub from '@/assets/images/site/bhadlaSub.webp';
import gridBattery from '@/assets/images/drawings/grid-battery-project-1.webp';
import solarStoragePark from '@/assets/images/drawings/solar-plus-storage-park-1.webp';
import industrialBess from '@/assets/images/drawings/industrial-backup-bess-1.webp';
import type { IconName } from '@/components/ui/Icon';
import type { Project } from '@/types';

export const PROCESS = [
  { title: 'Generate', text: 'Our solar plants produce clean energy during the day.', image: cityRoof, alt: 'Solar panels generating power' },
  {
    title: 'Store',
    text: 'Surplus energy is stored in our grid-scale battery systems instead of going to waste.',
    image: batteryStore,
    alt: 'Illustration: battery storage containers',
  },
  {
    title: 'Deliver',
    text: 'We supply that stored power to government utilities through the grid, or straight to industries and companies, at the times they need it most.',
    image: substationDeliver,
    alt: 'Illustration: a grid substation fed by battery storage',
  },
];

export interface Highlight {
  label: string;
  text: string;
}

export interface Audience {
  id: string;
  dark: boolean;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  points: Highlight[];
  cta: string;
}

export const AUDIENCES: Audience[] = [
  {
    id: 'grid',
    dark: true,
    image: elecSub,
    alt: 'Grid substation',
    eyebrow: 'For Government & Grid',
    title: 'Firm, Peak-Ready Power for Utilities',
    text: 'We supply storage-backed solar power to state distribution companies (DISCOMs), central agencies and grid operators. We do this through long-term power purchase agreements (PPAs) and government tenders.',
    points: [
      { label: 'Peak-hour supply:', text: '4- to 6-hour storage-backed power when demand is highest' },
      { label: 'Firm & dispatchable renewable energy:', text: 'solar that can be scheduled like conventional power' },
      {
        label: 'Resource adequacy support:',
        text: 'helps DISCOMs meet their resource adequacy obligations under the Electricity (Amendment) Rules, 2022',
      },
      { label: 'Lower procurement cost:', text: 'less reliance on costly short-term exchange purchases' },
      { label: 'Grid support services:', text: 'frequency response and grid balancing from our battery fleet' },
    ],
    cta: 'Partner With Us on Tenders & PPAs ›',
  },
  {
    id: 'industries',
    dark: false,
    image: batteryOnsite,
    alt: 'Illustration: on-site battery storage at an industrial site',
    eyebrow: 'For Industries & Companies',
    title: 'Green Power, Direct to Your Business',
    text: 'We supply stored solar power directly to factories, commercial buildings, data centres and large companies. Supply is through open access, group captive or long-term supply agreements.',
    points: [
      { label: 'Power beyond daylight:', text: 'solar energy available in the evening and night shifts, not just daytime' },
      { label: 'Predictable tariffs:', text: 'long-term fixed or indexed pricing that protects you from tariff hikes' },
      { label: 'Lower energy bills:', text: 'reduce peak-hour charges and diesel generator use' },
      { label: 'Meet sustainability goals:', text: 'verified green power for ESG, RE100 and net-zero targets' },
      { label: 'Zero capital investment:', text: 'we build, own and operate. You pay only for the power you use.' },
    ],
    cta: 'Get a Power Supply Quote ›',
  },
];

/** One character per hour: '-' no supply, 'D' direct solar, 'S' stored power, 'O' on demand. */
export type HourPattern = string;

export const SUPPLY_OPTIONS: Array<{ icon: IconName; title: string; text: string; hoursLabel: string; hours: HourPattern }> = [
  {
    icon: 'clock',
    title: 'Peak Power Supply',
    text: 'Stored solar delivered during evening peak hours (4–6 hours). Ideal for DISCOMs and industries with high peak tariffs.',
    hoursLabel: 'Supply hours · evening peak',
    hours: '------------------SSSSS-',
  },
  {
    icon: 'history',
    title: 'Round-the-Clock (RTC) Green Power',
    text: 'Solar plus storage, combined to supply steady power across day and night shifts.',
    hoursLabel: 'Supply hours · day and night',
    hours: 'SSSSSSSDDDDDDDDDDSSSSSSS',
  },
  {
    icon: 'sun',
    title: 'Daytime + Evening Blend',
    text: 'Direct solar supply by day and battery-backed supply into the evening, at one blended tariff.',
    hoursLabel: 'Supply hours · day into evening',
    hours: '-------DDDDDDDDDDSSSSS--',
  },
  {
    icon: 'shieldCheck',
    title: 'Reliability & Backup Supply',
    text: 'Battery-backed supply for critical operations such as data centres, hospitals and continuous-process plants.',
    hoursLabel: 'Supply hours · whenever needed',
    hours: 'OOOOOOOOOOOOOOOOOOOOOOOO',
  },
];

export interface TimelineStop {
  title: string;
  text: string;
}

export interface DeliveryRoute {
  id: string;
  image: string;
  alt: string;
  credit: string;
  eyebrow: string;
  title: string;
  text: string;
  stops: TimelineStop[];
  note: string;
  bestFor: string[];
  needs: string[];
}

export const DELIVERY_ROUTES: DeliveryRoute[] = [
  {
    id: 'dedicated-line',
    image: perunad,
    alt: '33 kV substation in Perunad, Kerala',
    credit: 'Photo: Subeesh Bose · Public domain',
    eyebrow: 'Route 1 · Dedicated line',
    title: 'Direct to you over our own line',
    text: 'We build a private 33 kV line from our solar and battery plant to your site. Stored power flows straight to a dedicated section of your load, without using the state’s transmission or distribution lines.',
    stops: [
      { title: 'Solar plant', text: 'Charges the battery by day' },
      { title: 'Battery storage', text: 'Discharges in the evening and at night' },
      { title: '33 kV step-up', text: 'Transformer and breaker at our site' },
      { title: 'Our dedicated line', text: 'A private 33 kV line; no state lines used' },
      { title: 'Your receiving bay', text: 'Switchgear, metering and protection relays' },
      { title: 'Changeover switch', text: 'Feeds your load from our supply or the grid, never both at once' },
    ],
    note: 'The grid stays as backup. If our supply stops, the changeover moves that load to the grid and your UPS covers the gap.',
    bestFor: ['Large, steady loads such as data centres and industrial campuses', 'Plants of about 25 MW or more, with a committed buyer'],
    needs: [
      'A small receiving bay at your site, about 150–400 sq m',
      'Right-of-way for the line between our plant and your site',
      'Electrical safety approval (CEIG) and a fire NOC for the battery site',
      'Your agreement on the bay, the space and the design',
    ],
  },
  {
    id: 'through-grid',
    image: bhadlaSub,
    alt: 'Grid substation at the Bhadla solar plant, Rajasthan',
    credit: 'Photo: Sarvajanik Puralekh · CC BY-SA 2.0',
    eyebrow: 'Route 2 · Through the grid',
    title: 'Delivered through the state grid',
    text: 'Our plant connects to the nearest state substation, and the stored power is wheeled to you over the grid under green energy open access. You keep your existing grid connection.',
    stops: [
      { title: 'Solar plant', text: 'Charges the battery by day' },
      { title: 'Battery storage', text: 'Discharges in the evening and at night' },
      { title: 'Nearest substation', text: 'Our plant connects to the state network' },
      { title: 'State grid, open access', text: 'The power is wheeled to you' },
      { title: 'Your existing connection', text: 'No new line or bay at your site' },
    ],
    note: 'Under group captive, where you hold at least 26% of the plant company and use at least 51% of its power, cross-subsidy surcharge is normally waived.',
    bestFor: ['Plants under about 10–15 MW', 'Buyers who want green power without a new line to their site'],
    needs: [
      'Open access approval from the state nodal agency',
      'A supply agreement: group captive or third-party sale',
      'Wheeling, transmission and banking charges, which apply on this route',
    ],
  },
];

export const ROUTE_GUIDE = [
  { size: 'Under about 10–15 MW', route: 'Through the grid, as group captive or third-party open access' },
  { size: 'About 15–25 MW', route: 'We compare the cost of both routes for your site' },
  { size: '25 MW or more, with a committed buyer', route: 'A dedicated line can pay off, with your written agreement and a regulator’s order' },
];

export const INDUSTRIES: Array<{ icon: IconName; label: string }> = [
  { icon: 'server', label: 'Data centres & IT parks' },
  { icon: 'pylon', label: 'State utilities & DISCOMs' },
  { icon: 'factory', label: 'Manufacturing & heavy industry' },
  { icon: 'office', label: 'Commercial buildings, malls & hotels' },
  { icon: 'plusSquare', label: 'Hospitals & healthcare campuses' },
  { icon: 'snowflake', label: 'Cold storage & food processing' },
  { icon: 'spark', label: 'Textiles, cement, steel & chemicals' },
];

export const BUYING_STEPS = [
  { title: 'Share your demand', text: 'Your load profile, peak hours and current tariff.' },
  { title: 'Get a supply proposal', text: 'We design a supply plan (peak, RTC or blended) with a clear per-unit tariff.' },
  { title: 'Sign the agreement', text: 'A long-term PPA or supply agreement with transparent terms.' },
  { title: 'We build & connect', text: 'We develop the solar + storage plant and handle grid connectivity and approvals.' },
  { title: 'Receive power & reports', text: 'Steady supply, monthly billing and green energy certificates or reports.' },
];

export const BATTERY_PROJECTS: Project[] = [
  { heading: 'Grid Battery Project', image: gridBattery, category: 'Battery Storage', location: 'Gujarat, India', capacity: '100 MW', output: '400 MWh' },
  {
    heading: 'Solar-Plus-Storage Park',
    image: solarStoragePark,
    category: 'Battery Storage',
    location: 'Rajasthan, India',
    capacity: '150 MW solar',
    output: '300 MWh storage',
  },
  { heading: 'Industrial Backup BESS', image: industrialBess, category: 'Battery Storage', location: 'Maharashtra, India', capacity: '10 MW', output: '40 MWh' },
];
