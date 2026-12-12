import aston from '@/assets/images/solar/aston.webp';
import cazri from '@/assets/images/solar/cazri.webp';
import cazri2 from '@/assets/images/solar/cazri2.webp';
import eglo from '@/assets/images/solar/eglo.webp';
import iitm from '@/assets/images/solar/iitm.webp';
import type { AnchorItem } from '@/components/common/AnchorNav';
import type { Definition } from '@/components/common/DefinitionList';
import type { FlowNode } from '@/components/common/FlowDiagram';
import { AGRI_PROJECTS, INDUSTRIAL_PROJECTS, OFFICE_PROJECTS, OPEN_LAND_PROJECTS, type SolarProject } from '@/constants/projects';
import type { SectionTone } from '@/types';

export const SOLAR_SECTIONS: AnchorItem[] = [
  { id: 'open-land', label: 'Open Land' },
  { id: 'agrivoltaics', label: 'Agrivoltaics' },
  { id: 'industrial', label: 'Industrial Buildings' },
  { id: 'office', label: 'Office Buildings' },
];

export const PLACES = [
  { id: 'open-land', label: 'Open Land', image: aston, alt: 'Ground-mounted solar park on open land', credit: 'Photo: Stausifr · CC BY-SA 3.0 (Wikimedia Commons)' },
  {
    id: 'agrivoltaics',
    label: 'Agrivoltaics',
    image: cazri2,
    alt: 'Crops growing between rows of solar panels at ICAR-CAZRI, Jodhpur',
    credit: 'Photo: Akmu.cazri · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    id: 'industrial',
    label: 'Industrial Buildings',
    image: eglo,
    alt: 'Factory with solar panels across its roof',
    credit: 'Photo: Alexander.kaufmann · CC BY-SA 4.0 (Wikimedia Commons)',
  },
  {
    id: 'office',
    label: 'Office Buildings',
    image: iitm,
    alt: 'Office building with rooftop solar panels',
    credit: 'Photo: Timothy A. Gonsalves · CC BY-SA 4.0 (Wikimedia Commons)',
  },
];

export const SOURCES_FLOW: FlowNode[][] = [
  [
    { icon: 'pin', title: 'Open land' },
    { icon: 'leaf', title: 'Agrivoltaics', iconTone: 'amber' },
    { icon: 'factory', title: 'Industrial buildings' },
    { icon: 'office', title: 'Office buildings', iconTone: 'amber' },
  ],
  [{ icon: 'battery', title: 'Battery storage', caption: 'Every site feeds our storage', dark: true, iconTone: 'orange' }],
  [
    { icon: 'pylon', title: 'Government grid', caption: 'Supplied to the state grid', iconTone: 'amber' },
    { icon: 'plug', title: 'Direct to clients', caption: 'Over a direct line or in containers' },
  ],
];


export interface SolarCategory {
  id: string;
  tone: SectionTone;
  eyebrow: string;
  title: string;
  figure: { image: string; alt: string; credit: string };
  paragraphs: string[];
  facts: Definition[];
  link?: { to: 'agrivoltaics'; label: string };
  projectsTitle: string;
  projects: SolarProject[];
}


export const SOLAR_CATEGORIES: SolarCategory[] = [
  {
    id: 'open-land',
    tone: 'peach',
    eyebrow: '01 — Open Land',
    title: 'Solar on open land',
    figure: { image: aston, alt: 'Rows of ground-mounted solar panels across an open site', credit: 'Photo: Stausifr · CC BY-SA 3.0' },
    paragraphs: [
      'On open land, rows of ground-mounted panels cover the whole site. These plants are built at utility scale, from tens to hundreds of megawatts, to supply large buyers.',
      'We choose large, contiguous sites with clear title, strong sunlight through the year and a grid substation nearby. Power is stored in battery storage and supplied to the government grid or directly to data centers, industries and government bodies.',
    ],
    facts: [
      { term: 'Land use', detail: 'The entire site is used for solar power' },
      { term: 'Scale', detail: 'Utility scale, from tens to hundreds of MW' },
      { term: 'Supplies', detail: 'The government grid, data centers, industries and government bodies' },
    ],
    projectsTitle: 'Open Land projects',
    projects: OPEN_LAND_PROJECTS,
  },
  {
    id: 'agrivoltaics',
    tone: 'white',
    eyebrow: '02 — Agrivoltaics',
    title: 'Solar power and farming on the same land',
    figure: { image: cazri, alt: 'Crops growing between rows of solar panels at ICAR-CAZRI, Jodhpur, Rajasthan', credit: 'Photo: Akmu.cazri · CC BY-SA 4.0' },
    paragraphs: [
      'With agrivoltaics, the same land produces food and energy. Panels are raised high enough for crops to grow beneath and between the rows, or for animals to graze.',
      'Shade from the panels reduces heat stress on crops and cuts water loss from the soil, so less irrigation is needed. Farmers earn extra income from electricity while the land stays productive.',
    ],
    facts: [
      { term: 'Land use', detail: 'Farming and solar generation on the same land' },
      { term: 'Benefits', detail: 'Less water loss, lower heat stress, extra farm income' },
      { term: 'Supplies', detail: 'The government grid or directly to clients' },
    ],
    link: { to: 'agrivoltaics', label: 'Read more about agrivoltaics ›' },
    projectsTitle: 'Agrivoltaics projects',
    projects: AGRI_PROJECTS,
  },
  {
    id: 'industrial',
    tone: 'mint',
    eyebrow: '03 — Industrial Buildings',
    title: 'Solar on factories and industrial buildings',
    figure: { image: eglo, alt: 'Factory building with solar panels across the roof', credit: 'Photo: Alexander.kaufmann · CC BY-SA 4.0' },
    paragraphs: [
      'Factories, warehouses and industrial sheds have large, flat and unshaded roofs that are well suited to solar. We install solar on these buildings so the building itself becomes a power plant, without using any extra land.',
      'The power is used on site first, running production lines and facilities during the day when demand is highest. Surplus power is stored in battery storage or supplied to the grid.',
    ],
    facts: [
      { term: 'Best for', detail: 'Factories, warehouses and logistics parks' },
      { term: 'Site needs', detail: 'A large, shade-free and structurally sound roof' },
      { term: 'Delivers', detail: 'Lower grid demand and lower power costs' },
    ],
    projectsTitle: 'Industrial Building projects',
    projects: INDUSTRIAL_PROJECTS,
  },
  {
    id: 'office',
    tone: 'white',
    eyebrow: '04 — Office Buildings',
    title: 'Solar on office and commercial buildings',
    figure: { image: iitm, alt: 'Office building in Chennai with solar panels on its roof', credit: 'Photo: Timothy A. Gonsalves · CC BY-SA 4.0' },
    paragraphs: [
      'Offices, IT buildings, malls and residential communities have roof space that usually stays empty. We use it to generate solar power right next to where it is used.',
      'These buildings use most of their power during working hours, when solar generation peaks, so the power supplies lighting, cooling and IT directly. Surplus power is stored or supplied to the grid.',
    ],
    facts: [
      { term: 'Best for', detail: 'Offices, IT parks, malls and residential communities' },
      { term: 'Site needs', detail: 'Usable roof area, owner approval and roof access' },
      { term: 'Delivers', detail: 'Clean power next to daytime demand' },
    ],
    projectsTitle: 'Office Building projects',
    projects: OFFICE_PROJECTS,
  },
];
