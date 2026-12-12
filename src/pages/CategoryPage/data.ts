import type { ProjectCategoryKey } from '@/constants/portfolio';
import type { StoryImageKey } from '@/constants/projectDetails';

export type SolarCategory = 'industrial' | 'office' | 'land';

export interface CategoryContent {
  projectKey: ProjectCategoryKey;
  eyebrow: string;
  title: string;
  /** Lower-case name used in "Questions about …". */
  short: string;
  heroImage: StoryImageKey;
  lead: string;
  cta: string;
  introTitle: string;
  intro: string[];
  offer: string[];
  benefits: string[];
  howTitle: string;
  how: Array<[string, string]>;
  typesEyebrow: string;
  typesTitle: string;
  types: Array<[string, string]>;
  needs: string[];
  storage: string;
  faq: Array<[string, string]>;
  ctaHeading: string;
  /** Second filter on the installations list: a segment per project, or size bands. */
  segLabel: string;
  segments: Record<string, string> | null;
}

export const WHY_US = [
  'Generation, storage and supply from one partner',
  'Battery storage for surplus power',
  'Projects across India',
  'Our support team as your single point of contact',
];

export const CATEGORY_CONTENT: Record<SolarCategory, CategoryContent> = {
  industrial: {
    projectKey: 'industrial',
    eyebrow: 'Solar Power Generation · 01',
    title: 'Industrial Building Solar',
    short: 'industrial building solar',
    heroImage: 'indFabrik',
    lead: 'Solar on factories, warehouses and industrial buildings, with power used on site and surplus stored in battery storage.',
    cta: 'Have a factory roof? Talk to us ›',
    introTitle: 'Businesses want lower power costs and a smaller carbon footprint',
    intro: [
      'Factories, warehouses and industrial sheds have large roofs that usually sit unused. Solar turns that space into a power plant, without taking any extra land or floor space.',
      'The power runs production lines and facilities during the day, when demand is highest. Surplus power is stored in battery storage or supplied to the grid, so nothing generated is wasted.',
    ],
    offer: [
      'Systems sized to your roof and power demand',
      'Power used on site first',
      'Surplus stored in battery storage or supplied to the grid',
      'Buy as Captive Power, CSR or REO',
    ],
    benefits: ['Lower power costs', 'Protection against rising tariffs', 'No extra land needed', 'Support for REO compliance', 'Lower carbon footprint'],
    howTitle: 'From site survey to clean power on your roof',
    how: [
      ['Site survey', 'We assess your roof area, structure, shading and power demand.'],
      ['Design', 'The system is sized to your roof and to how much power the site uses.'],
      ['Install', 'Panels go up on the roof while production continues below.'],
      ['Generate and store', 'Power is used on site first; surplus is stored in battery storage or supplied to the grid.'],
    ],
    typesEyebrow: 'Roof types we work with',
    typesTitle: 'Solar for every kind of industrial roof',
    types: [
      ['Metal sheet roofs', 'Common on factories and warehouses; panels are clamped to the sheet profile.'],
      ['RCC flat roofs', 'Concrete roofs with mounting structures set at the best angle to the sun.'],
      ['Elevated structures', 'Raised frames that keep the roof below usable for equipment or access.'],
      ['Carports and sheds', 'Solar over parking and loading areas, adding shade as well as power.'],
    ],
    needs: ['A large, shade-free roof', 'A structurally sound roof with years of life left', 'Daytime power demand on site', 'Long-term use of the building'],
    storage: 'Surplus power from your roof is stored in battery storage and supplied when it is needed.',
    faq: [
      [
        'How much roof area do I need?',
        'It depends on your power demand. Share your roof area and monthly consumption through the enquiry form and our team will size a system for you.',
      ],
      ['Will installation stop production?', 'No. Work happens on the roof, so operations below continue during installation.'],
      ['What happens to surplus power?', 'Surplus is stored in battery storage or supplied to the grid, so nothing generated is wasted.'],
    ],
    ctaHeading: 'Turn your factory roof into a power plant',
    segLabel: 'Segment',
    segments: {
      'Automotive Plant': 'Automotive',
      'Logistics Park': 'Logistics',
      'Textile Mill Rooftop': 'Textiles',
      'Engineering Works Rooftop': 'Engineering',
      'Doors Manufacturing Plant': 'Manufacturing',
      'Chemical Plant Rooftop': 'Chemicals',
    },
  },
  office: {
    projectKey: 'office',
    eyebrow: 'Solar Power Generation · 02',
    title: 'Office Building Solar',
    short: 'office building solar',
    heroImage: 'iitm',
    lead: 'Solar on offices, IT buildings, malls, campuses and residential communities, generating power right where it is used.',
    cta: 'Have a building roof? Talk to us ›',
    introTitle: 'Roof space that powers the building beneath it',
    intro: [
      'Offices, campuses, malls and residential communities have roof space that usually stays empty. We use it to generate solar power right next to where it is used.',
      'These buildings use most of their power during working hours, when solar generation peaks, so the power supplies lighting, cooling and IT directly.',
    ],
    offer: [
      'Systems sized to the roof and the building’s demand',
      'Power supplied to the building first',
      'Surplus stored or supplied to the grid',
      'Buy as Captive Power or CSR',
    ],
    benefits: [
      'Lower daytime power costs',
      'Visible support for sustainability goals',
      'Uses roof space that would otherwise be empty',
      'Lower carbon footprint',
    ],
    howTitle: 'Clean power from the roof above your building',
    how: [
      ['Site survey', 'We check roof area, access, structure and the building’s power use.'],
      ['Approvals', 'We work with the building owner or society on approvals and roof access.'],
      ['Install', 'Panels are installed with minimal disruption to occupants.'],
      ['Generate', 'Solar supplies the building during the day; surplus is stored or supplied to the grid.'],
    ],
    typesEyebrow: 'Buildings we work with',
    typesTitle: 'Solar for every kind of commercial building',
    types: [
      ['Offices and IT parks', 'High daytime demand for lighting, cooling and IT.'],
      ['Malls and retail', 'Large roofs and long opening hours.'],
      ['Campuses', 'Universities, hospitals and research campuses with several roofs.'],
      ['Residential communities', 'Shared roofs supplying homes across a community.'],
    ],
    needs: ['Usable roof area free of shade', 'Owner or society approval', 'Roof access for maintenance', 'A structural check of the roof'],
    storage: 'Store surplus daytime solar in battery storage and use it when the building needs it.',
    faq: [
      ['Can a residential community go solar together?', 'Yes. Roofs across the community can be pooled into one system that supplies every home.'],
      ['Do occupants need to do anything?', 'No. The system runs in the background and our team handles maintenance.'],
      ['What if the building uses more power than the roof generates?', 'Solar supplies part of the demand and the grid supplies the rest.'],
    ],
    ctaHeading: 'Put your building’s roof to work',
    segLabel: 'Segment',
    segments: {
      'City Center Mall': 'Retail',
      'Green Residency': 'Residential',
      'Tech Campus Rooftop': 'Technology',
      'University Rooftop': 'Education',
      'Medical Campus Rooftop': 'Healthcare',
      'Research Campus Solar': 'Research',
    },
  },
  land: {
    projectKey: 'land',
    eyebrow: 'Solar Power Generation · 03 · Full Land',
    title: 'Entire Land Solar',
    short: 'entire land solar',
    heroImage: 'aston',
    lead: 'Utility-scale solar where the whole site is used for generation, with power stored in battery storage and supplied to the grid or directly to clients.',
    cta: 'Have land for solar? Talk to us ›',
    introTitle: 'The whole site, used for solar power',
    intro: [
      'With entire land solar power generation, rows of ground-mounted panels cover the full site. Plants are built at utility scale to supply large buyers.',
      'We look for large, contiguous land with clear title, strong sunlight through the year and a nearby grid substation.',
      'Power is stored in battery storage and supplied to the government grid or directly to data centers, industries and government bodies.',
    ],
    offer: [
      'Utility-scale ground-mounted plants',
      'Battery storage for supply beyond daylight hours',
      'Supply to the government grid or directly to clients',
      'Buy as Captive Power or REO',
    ],
    benefits: ['Clean power at the scale large buyers need', 'Long-term income for landowners', 'Support for REO compliance'],
    howTitle: 'From land to grid at utility scale',
    how: [
      ['Land assessment', 'We check title, size, sunlight, terrain and distance to a substation.'],
      ['Development', 'Approvals, design and grid connection are planned for the site.'],
      ['Build', 'Ground-mounted arrays and battery storage are installed across the site.'],
      ['Store and supply', 'Power is stored and supplied to the grid or directly to clients.'],
    ],
    typesEyebrow: 'How plants are built',
    typesTitle: 'Ground-mounted solar options',
    types: [
      ['Fixed-tilt arrays', 'Panels set at a fixed angle facing the sun; simple and low-maintenance.'],
      ['Single-axis trackers', 'Panels that follow the sun through the day to generate more power.'],
      ['Solar plus storage', 'Arrays paired with battery storage for supply beyond daylight hours.'],
      ['Grid-connected parks', 'Plants connected to a nearby substation to supply the government grid.'],
    ],
    needs: ['Large, contiguous land with clear title', 'Strong sunlight through the year', 'A nearby grid substation', 'Road access for construction'],
    storage: 'Power from our solar parks is stored in battery storage, then supplied to the grid or delivered in containers.',
    faq: [
      ['How much land does a solar park need?', 'Land needs depend on the design. Share your site details and we will assess it.'],
      ['Can I lease my land for solar?', 'Yes. Tell us about your land through the enquiry form and our team will follow up.'],
      ['Where does the power go?', 'It is stored in battery storage and supplied to the government grid or directly to clients.'],
      ['Who buys the power?', 'Data centers, industries and government bodies, as Captive Power or to meet REO.'],
    ],
    ctaHeading: 'Have a large site for solar?',
    segLabel: 'Size',
    segments: null,
  },
};
