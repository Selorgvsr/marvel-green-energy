import aston115 from '@/assets/images/solar/aston115.webp';
import karB from '@/assets/images/solar/karB.webp';
import gmr from '@/assets/images/solar/gmr.webp';
import tel from '@/assets/images/solar/tel.webp';
import maha from '@/assets/images/solar/maha.webp';
import cochin from '@/assets/images/solar/cochin.webp';
import sustain from '@/assets/images/solar/sustain.webp';
import mehsana from '@/assets/images/solar/mehsana.webp';
import sgvu from '@/assets/images/solar/sgvu.webp';
import periyar from '@/assets/images/solar/periyar.webp';
import aiims from '@/assets/images/solar/aiims.webp';
import npl from '@/assets/images/solar/npl.webp';
import highlands from '@/assets/images/drawings/highlands-agri-solar-1.webp';
import grazing from '@/assets/images/drawings/grazing-solar-farm-1.webp';
import farmCluster from '@/assets/images/drawings/farm-solar-cluster-1.webp';
import millet from '@/assets/images/drawings/millet-agri-solar-1.webp';
import vegetable from '@/assets/images/drawings/vegetable-agri-solar-1.webp';
import canalBelt from '@/assets/images/drawings/canal-belt-agri-solar-1.webp';
import logisticsPark from '@/assets/images/drawings/logistics-park-1.webp';
import textileMill from '@/assets/images/drawings/textile-mill-rooftop-1.webp';
import engineeringWorks from '@/assets/images/drawings/engineering-works-rooftop-1.webp';
import doorsPlant from '@/assets/images/drawings/doors-manufacturing-plant-1.webp';
import chemicalPlant from '@/assets/images/drawings/chemical-plant-rooftop-1.webp';
import cityMall from '@/assets/images/drawings/city-center-mall-1.webp';
import type { Project } from '@/types';

/** A project shown with a short description (Solar and Agrivoltaics pages). */
export type SolarProject = Project & { description: string };

const OPEN = 'Open Land';
const AGRI = 'Agrivoltaics';
const INDUSTRIAL = 'Industrial Building';
const OFFICE = 'Office Building';

export const OPEN_LAND_PROJECTS: SolarProject[] = [
  { heading: 'Thoothukudi Solar Park', image: aston115, category: OPEN, location: 'Thoothukudi, Tamil Nadu', description: 'Our largest project: utility-scale solar across an entire site on Tamil Nadu’s southern coast.', capacity: '250 MW', output: '450M kWh/yr' },
  { heading: 'Open Access Cluster', image: karB, category: OPEN, location: 'Karnataka', description: 'A cluster of open-land plants selling power directly to large buyers through open access.', capacity: '180 MW', output: '320M kWh/yr' },
  { heading: 'Kutch Solar Park', image: gmr, category: OPEN, location: 'Kutch, Gujarat', description: 'Ground-mounted arrays across an entire site in the sun-rich Kutch region.', capacity: '120 MW', output: '210M kWh/yr' },
  { heading: 'Deccan Solar Park', image: tel, category: OPEN, location: 'Mahbubnagar, Telangana', description: 'Utility-scale solar on the Deccan plateau, supplying the grid and direct clients.', capacity: '50 MW', output: '85M kWh/yr' },
  { heading: 'Marathwada Solar Park', image: maha, category: OPEN, location: 'Aurangabad, Maharashtra', description: 'Ground-mounted solar across an entire site, stored and supplied to the grid.', capacity: '70 MW', output: '118M kWh/yr' },
  { heading: 'Airport Solar Field', image: cochin, category: OPEN, location: 'Kochi, Kerala', description: 'Open land beside an airport turned into a ground-mounted solar field.', capacity: '40 MW', output: '52M kWh/yr' },
];

export const AGRI_PROJECTS: SolarProject[] = [
  { heading: 'Highlands Agri-Solar', image: highlands, category: AGRI, location: 'Maharashtra', description: 'Crops are grown beneath and between raised panel rows across 900 acres.', capacity: '60 MW', output: '900 acres' },
  { heading: 'Grazing Solar Farm', image: grazing, category: AGRI, location: 'Karnataka', description: 'Sheep and goats graze the land around and under the arrays.', capacity: '35 MW', output: '520 acres' },
  { heading: 'Farm Solar Cluster', image: farmCluster, category: AGRI, location: 'Nashik, Maharashtra', description: 'Raised panels share farmland with crops, so the land yields food and energy.', capacity: '25 MW', output: '380 acres' },
  { heading: 'Millet Agri-Solar', image: millet, category: AGRI, location: 'Tumakuru, Karnataka', description: 'Grain crops grow beneath raised panels on 450 acres of farmland.', capacity: '30 MW', output: '450 acres' },
  { heading: 'Vegetable Agri-Solar', image: vegetable, category: AGRI, location: 'Anand, Gujarat', description: 'Vegetables are cultivated in the partial shade of raised panels.', capacity: '20 MW', output: '300 acres' },
  { heading: 'Canal Belt Agri-Solar', image: canalBelt, category: AGRI, location: 'Bathinda, Punjab', description: 'Irrigated farmland shared between field crops and rows of solar panels.', capacity: '15 MW', output: '230 acres' },
];

export const INDUSTRIAL_PROJECTS: SolarProject[] = [
  { heading: 'Automotive Plant', image: sustain, category: INDUSTRIAL, location: 'Chennai, Tamil Nadu', description: 'Rooftop solar powering an automotive plant’s production lines through the working day.', capacity: '2.5 MW', output: '3.8M kWh/yr' },
  { heading: 'Logistics Park', image: logisticsPark, category: INDUSTRIAL, location: 'Pune, Maharashtra', description: 'Panels across long warehouse roofs run lighting, material handling and cold storage.', capacity: '5.2 MW', output: '7.5M kWh/yr' },
  { heading: 'Textile Mill Rooftop', image: textileMill, category: INDUSTRIAL, location: 'Coimbatore, Tamil Nadu', description: 'Solar on a mill’s own roof cuts one of its largest operating costs: electricity.', capacity: '3.4 MW', output: '5.0M kWh/yr' },
  { heading: 'Engineering Works Rooftop', image: engineeringWorks, category: INDUSTRIAL, location: 'Vapi, Gujarat', description: 'Rooftop solar running an engineering works during peak daytime demand.', capacity: '4 MW', output: '5.8M kWh/yr' },
  { heading: 'Doors Manufacturing Plant', image: doorsPlant, category: INDUSTRIAL, location: 'Hyderabad, Telangana', description: 'Factory-roof solar powering a doors manufacturing plant through the day.', capacity: '2 MW', output: '2.9M kWh/yr' },
  { heading: 'Chemical Plant Rooftop', image: chemicalPlant, category: INDUSTRIAL, location: 'Guna, Madhya Pradesh', description: 'Solar across the roofs of a chemical plant, with surplus stored or sent to the grid.', capacity: '6 MW', output: '8.7M kWh/yr' },
];

export const OFFICE_PROJECTS: SolarProject[] = [
  { heading: 'City Center Mall', image: cityMall, category: OFFICE, location: 'Delhi NCR', description: 'Rooftop solar covering the daytime cooling and lighting loads of a commercial building.', capacity: '1.2 MW', output: '1.8M kWh/yr' },
  { heading: 'Green Residency', image: mehsana, category: OFFICE, location: 'Hyderabad, Telangana', description: 'Rooftop solar across a residential community, about 4 kW per home.', capacity: '480 kW', output: '120 homes' },
  { heading: 'Tech Campus Rooftop', image: sgvu, category: OFFICE, location: 'Jaipur, Rajasthan', description: 'Solar on a technology campus’s roofs supplies lighting, cooling and IT.', capacity: '1.5 MW', output: '2.3M kWh/yr' },
  { heading: 'University Rooftop', image: periyar, category: OFFICE, location: 'Salem, Tamil Nadu', description: 'Campus rooftops generating power for lecture halls and labs during the day.', capacity: '800 kW', output: '1.1M kWh/yr' },
  { heading: 'Medical Campus Rooftop', image: aiims, category: OFFICE, location: 'Kalyani, West Bengal', description: 'Solar on hospital building roofs supplies daytime power for wards and outpatient blocks.', capacity: '1 MW', output: '1.3M kWh/yr' },
  { heading: 'Research Campus Solar', image: npl, category: OFFICE, location: 'New Delhi, Delhi', description: 'Solar beside a research campus’s labs, generating power next to daytime demand.', capacity: '600 kW', output: '0.8M kWh/yr' },
];
