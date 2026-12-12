// Generated from the handoff's projects-data.js (listing fields only).
// Entries with `sample: true` are sample data in the handoff, shown in the list as designed.
import solarSustain from '@/assets/images/solar/sustain.webp';
import drawingsLogisticsPark1 from '@/assets/images/drawings/logistics-park-1.webp';
import drawingsTextileMillRooftop1 from '@/assets/images/drawings/textile-mill-rooftop-1.webp';
import drawingsCityCenterMall1 from '@/assets/images/drawings/city-center-mall-1.webp';
import solarMehsana from '@/assets/images/solar/mehsana.webp';
import solarAston115 from '@/assets/images/solar/aston115.webp';
import solarKarB from '@/assets/images/solar/karB.webp';
import drawingsHighlandsAgriSolar1 from '@/assets/images/drawings/highlands-agri-solar-1.webp';
import drawingsGrazingSolarFarm1 from '@/assets/images/drawings/grazing-solar-farm-1.webp';
import drawingsGridBatteryProject1 from '@/assets/images/drawings/grid-battery-project-1.webp';
import drawingsSolarPlusStoragePark1 from '@/assets/images/drawings/solar-plus-storage-park-1.webp';
import drawingsIndustrialBackupBess1 from '@/assets/images/drawings/industrial-backup-bess-1.webp';
import drawingsEngineeringWorksRooftop1 from '@/assets/images/drawings/engineering-works-rooftop-1.webp';
import drawingsDoorsManufacturingPlant1 from '@/assets/images/drawings/doors-manufacturing-plant-1.webp';
import drawingsChemicalPlantRooftop1 from '@/assets/images/drawings/chemical-plant-rooftop-1.webp';
import solarSgvu from '@/assets/images/solar/sgvu.webp';
import solarPeriyar from '@/assets/images/solar/periyar.webp';
import solarAiims from '@/assets/images/solar/aiims.webp';
import solarNpl from '@/assets/images/solar/npl.webp';
import solarGmr from '@/assets/images/solar/gmr.webp';
import drawingsFarmSolarCluster1 from '@/assets/images/drawings/farm-solar-cluster-1.webp';
import solarTel from '@/assets/images/solar/tel.webp';
import solarMaha from '@/assets/images/solar/maha.webp';
import solarCochin from '@/assets/images/solar/cochin.webp';
import drawingsMilletAgriSolar1 from '@/assets/images/drawings/millet-agri-solar-1.webp';
import drawingsVegetableAgriSolar1 from '@/assets/images/drawings/vegetable-agri-solar-1.webp';
import drawingsCanalBeltAgriSolar1 from '@/assets/images/drawings/canal-belt-agri-solar-1.webp';

export type ProjectCategoryKey = 'industrial' | 'office' | 'land' | 'agri' | 'battery';

export interface PortfolioProject {
  slug: string;
  name: string;
  category: ProjectCategoryKey;
  /** Category label shown on the card chip. */
  categoryLabel: string;
  /** City, when the project has one (some list the state only). */
  city: string;
  state: string;
  location: string;
  /** Installed capacity in MW, for sorting and grouping. */
  mw: number;
  capacity: string;
  output: string;
  image: string;
  sample: boolean;
}

export const PORTFOLIO: PortfolioProject[] = [
  { slug: "automotive-plant", name: "Automotive Plant", category: "industrial", categoryLabel: "Industrial Building", city: "Chennai", state: "Tamil Nadu", location: "Chennai, Tamil Nadu", mw: 2.5, capacity: "2.5 MW", output: "3.8M kWh/yr", image: solarSustain, sample: false },
  { slug: "logistics-park", name: "Logistics Park", category: "industrial", categoryLabel: "Industrial Building", city: "Pune", state: "Maharashtra", location: "Pune, Maharashtra", mw: 5.2, capacity: "5.2 MW", output: "7.5M kWh/yr", image: drawingsLogisticsPark1, sample: false },
  { slug: "textile-mill-rooftop", name: "Textile Mill Rooftop", category: "industrial", categoryLabel: "Industrial Building", city: "Coimbatore", state: "Tamil Nadu", location: "Coimbatore, Tamil Nadu", mw: 3.4, capacity: "3.4 MW", output: "5.0M kWh/yr", image: drawingsTextileMillRooftop1, sample: false },
  { slug: "city-center-mall", name: "City Center Mall", category: "office", categoryLabel: "Office Building", city: "Delhi NCR", state: "Delhi", location: "Delhi NCR, Delhi", mw: 1.2, capacity: "1.2 MW", output: "1.8M kWh/yr", image: drawingsCityCenterMall1, sample: false },
  { slug: "green-residency", name: "Green Residency", category: "office", categoryLabel: "Office Building", city: "Hyderabad", state: "Telangana", location: "Hyderabad, Telangana", mw: 0.48, capacity: "480 kW", output: "120 homes", image: solarMehsana, sample: false },
  { slug: "thoothukudi-solar-park", name: "Thoothukudi Solar Park", category: "land", categoryLabel: "Open Land", city: "Thoothukudi", state: "Tamil Nadu", location: "Thoothukudi, Tamil Nadu", mw: 250, capacity: "250 MW", output: "450M kWh/yr", image: solarAston115, sample: false },
  { slug: "open-access-cluster", name: "Open Access Cluster", category: "land", categoryLabel: "Open Land", city: "", state: "Karnataka", location: "Karnataka", mw: 180, capacity: "180 MW", output: "320M kWh/yr", image: solarKarB, sample: false },
  { slug: "highlands-agri-solar", name: "Highlands Agri-Solar", category: "agri", categoryLabel: "Agrivoltaics", city: "", state: "Maharashtra", location: "Maharashtra", mw: 60, capacity: "60 MW", output: "900 acres", image: drawingsHighlandsAgriSolar1, sample: false },
  { slug: "grazing-solar-farm", name: "Grazing Solar Farm", category: "agri", categoryLabel: "Agrivoltaics", city: "", state: "Karnataka", location: "Karnataka", mw: 35, capacity: "35 MW", output: "520 acres", image: drawingsGrazingSolarFarm1, sample: false },
  { slug: "grid-battery-project", name: "Grid Battery Project", category: "battery", categoryLabel: "Battery Storage", city: "", state: "Gujarat", location: "Gujarat", mw: 100, capacity: "100 MW", output: "400 MWh", image: drawingsGridBatteryProject1, sample: false },
  { slug: "solar-plus-storage-park", name: "Solar-Plus-Storage Park", category: "battery", categoryLabel: "Battery Storage", city: "", state: "Rajasthan", location: "Rajasthan", mw: 150, capacity: "150 MW solar", output: "300 MWh storage", image: drawingsSolarPlusStoragePark1, sample: false },
  { slug: "industrial-backup-bess", name: "Industrial Backup BESS", category: "battery", categoryLabel: "Battery Storage", city: "", state: "Maharashtra", location: "Maharashtra", mw: 10, capacity: "10 MW", output: "40 MWh", image: drawingsIndustrialBackupBess1, sample: false },
  { slug: "engineering-works-rooftop", name: "Engineering Works Rooftop", category: "industrial", categoryLabel: "Industrial Building", city: "Vapi", state: "Gujarat", location: "Vapi, Gujarat", mw: 4, capacity: "4 MW", output: "5.8M kWh/yr", image: drawingsEngineeringWorksRooftop1, sample: true },
  { slug: "doors-manufacturing-plant", name: "Doors Manufacturing Plant", category: "industrial", categoryLabel: "Industrial Building", city: "Hyderabad", state: "Telangana", location: "Hyderabad, Telangana", mw: 2, capacity: "2 MW", output: "2.9M kWh/yr", image: drawingsDoorsManufacturingPlant1, sample: true },
  { slug: "chemical-plant-rooftop", name: "Chemical Plant Rooftop", category: "industrial", categoryLabel: "Industrial Building", city: "Guna", state: "Madhya Pradesh", location: "Guna, Madhya Pradesh", mw: 6, capacity: "6 MW", output: "8.7M kWh/yr", image: drawingsChemicalPlantRooftop1, sample: true },
  { slug: "tech-campus-rooftop", name: "Tech Campus Rooftop", category: "office", categoryLabel: "Office Building", city: "Jaipur", state: "Rajasthan", location: "Jaipur, Rajasthan", mw: 1.5, capacity: "1.5 MW", output: "2.3M kWh/yr", image: solarSgvu, sample: true },
  { slug: "university-rooftop", name: "University Rooftop", category: "office", categoryLabel: "Office Building", city: "Salem", state: "Tamil Nadu", location: "Salem, Tamil Nadu", mw: 0.8, capacity: "800 kW", output: "1.1M kWh/yr", image: solarPeriyar, sample: true },
  { slug: "medical-campus-rooftop", name: "Medical Campus Rooftop", category: "office", categoryLabel: "Office Building", city: "Kalyani", state: "West Bengal", location: "Kalyani, West Bengal", mw: 1, capacity: "1 MW", output: "1.3M kWh/yr", image: solarAiims, sample: true },
  { slug: "research-campus-solar", name: "Research Campus Solar", category: "office", categoryLabel: "Office Building", city: "New Delhi", state: "Delhi", location: "New Delhi, Delhi", mw: 0.6, capacity: "600 kW", output: "0.8M kWh/yr", image: solarNpl, sample: true },
  { slug: "kutch-solar-park", name: "Kutch Solar Park", category: "land", categoryLabel: "Open Land", city: "Kutch", state: "Gujarat", location: "Kutch, Gujarat", mw: 120, capacity: "120 MW", output: "210M kWh/yr", image: solarGmr, sample: true },
  { slug: "farm-solar-cluster", name: "Farm Solar Cluster", category: "agri", categoryLabel: "Agrivoltaics", city: "Nashik", state: "Maharashtra", location: "Nashik, Maharashtra", mw: 25, capacity: "25 MW", output: "380 acres", image: drawingsFarmSolarCluster1, sample: true },
  { slug: "deccan-solar-park", name: "Deccan Solar Park", category: "land", categoryLabel: "Open Land", city: "Mahbubnagar", state: "Telangana", location: "Mahbubnagar, Telangana", mw: 50, capacity: "50 MW", output: "85M kWh/yr", image: solarTel, sample: true },
  { slug: "marathwada-solar-park", name: "Marathwada Solar Park", category: "land", categoryLabel: "Open Land", city: "Aurangabad", state: "Maharashtra", location: "Aurangabad, Maharashtra", mw: 70, capacity: "70 MW", output: "118M kWh/yr", image: solarMaha, sample: true },
  { slug: "airport-solar-field", name: "Airport Solar Field", category: "land", categoryLabel: "Open Land", city: "Kochi", state: "Kerala", location: "Kochi, Kerala", mw: 40, capacity: "40 MW", output: "52M kWh/yr", image: solarCochin, sample: true },
  { slug: "millet-agri-solar", name: "Millet Agri-Solar", category: "agri", categoryLabel: "Agrivoltaics", city: "Tumakuru", state: "Karnataka", location: "Tumakuru, Karnataka", mw: 30, capacity: "30 MW", output: "450 acres", image: drawingsMilletAgriSolar1, sample: true },
  { slug: "vegetable-agri-solar", name: "Vegetable Agri-Solar", category: "agri", categoryLabel: "Agrivoltaics", city: "Anand", state: "Gujarat", location: "Anand, Gujarat", mw: 20, capacity: "20 MW", output: "300 acres", image: drawingsVegetableAgriSolar1, sample: true },
  { slug: "canal-belt-agri-solar", name: "Canal Belt Agri-Solar", category: "agri", categoryLabel: "Agrivoltaics", city: "Bathinda", state: "Punjab", location: "Bathinda, Punjab", mw: 15, capacity: "15 MW", output: "230 acres", image: drawingsCanalBeltAgriSolar1, sample: true },
];

export const findProject = (slug: string | undefined) => PORTFOLIO.find((p) => p.slug === slug);
