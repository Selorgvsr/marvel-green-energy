import type { AnchorItem } from '@/components/common/AnchorNav';
import type { Definition } from '@/components/common/DefinitionList';
import type { FeatureItem } from '@/types';

export const AGRI_SECTIONS: AnchorItem[] = [
  { id: 'about', label: 'About agrivoltaics' },
  { id: 'solar', label: 'Solar in agrivoltaics' },
  { id: 'projects', label: 'Projects' },
];

export const ABOUT_FACTS: Definition[] = [
  { term: 'Land use', detail: 'Farming and solar generation on the same land' },
  { term: 'Grown below', detail: 'Crops, pasture and grazing livestock' },
  { term: 'Earns', detail: 'Farm income plus income from electricity' },
];

export const WHY_IT_MATTERS: FeatureItem[] = [
  { icon: 'layers', title: 'Dual-purpose land use', text: 'Crops grow beneath the panels, so one plot produces both food and electricity.' },
  { icon: 'thermometer', title: 'A better microclimate', text: 'Partial shade regulates temperature and cuts water evaporation, which helps crops in hot climates.' },
  { icon: 'drop', title: 'Water and soil conservation', text: 'Shaded soil holds moisture and erodes less, so fields need less irrigation and stay healthier.' },
  { icon: 'rupee', title: 'Extra income for farmers', text: 'Farmers earn from their produce and from the power their land generates, which adds financial stability.' },
  { icon: 'sprout', title: 'Food security', text: 'Farmland stays in farming while it also meets energy demand, so food production continues.' },
  { icon: 'globe', title: 'Climate action', text: 'Clean electricity reduces reliance on fossil fuels and helps protect crops from the effects of extreme weather.' },
];

export const GOOD_SITE: FeatureItem[] = [
  { icon: 'arrowsVertical', title: 'Panel height and layout', text: 'Panels are set high and spaced so enough light reaches the crops while power output stays strong.' },
  { icon: 'leaf', title: 'Crop selection and rotation', text: 'Crops are chosen for how well they grow in partial shade, with pests and diseases managed under the panels.' },
  { icon: 'drop', title: 'Water management', text: 'Irrigation is planned around lower evaporation and the changed sunlight beneath the panels.' },
  { icon: 'sprout', title: 'Soil health', text: 'Soil quality and microbial activity are monitored so the land stays fertile over the long term.' },
  { icon: 'flask', title: 'Testing crop combinations', text: 'Different crops are trialled under different panel layouts to find what performs best on each site.' },
  {
    icon: 'search',
    title: 'Environmental assessment',
    text: 'The full footprint of the system, from making and installing panels to running them, is weighed against conventional farming.',
  },
];

export const DIAGRAM_LEGEND = ['Panels raised high on posts', 'Crops grow in partial shade', 'Less water lost from the soil'];

export const SOLAR_BENEFITS = [
  'Lower energy bills with sustainable power',
  'Solar power for homes, industries and large enterprises',
  'Long-term savings and protection from rising energy prices',
];

export const POWER_USES: FeatureItem[] = [
  { icon: 'plug', title: 'Power farm operations', text: 'Solar energy runs irrigation pumps and farm equipment on site.' },
  { icon: 'home', title: 'Supply homes and businesses', text: 'Reliable, clean power for the community around the site.' },
  { icon: 'battery', title: 'Store energy', text: 'Surplus power is saved in battery storage for uninterrupted supply.' },
  { icon: 'pylon', title: 'Sell to the grid', text: 'Power exported to the government grid earns revenue.' },
  { icon: 'users', title: 'Support rural communities', text: 'Electricity reaches remote areas and lifts farm productivity.' },
];

export const KEY_BENEFITS: FeatureItem[] = [
  { icon: 'leaf', title: 'Environmental impact', text: 'Clean generation cuts greenhouse gas emissions and pollution, protecting ecosystems and biodiversity.' },
  { icon: 'sun', title: 'Renewable and sustainable', text: 'The sun is an inexhaustible source, giving a reliable supply with a low environmental footprint.' },
  { icon: 'rupee', title: 'Lower energy costs', text: 'Solar reduces or removes electricity bills, and with government support it is a sound long-term investment.' },
  {
    icon: 'bolt',
    title: 'Energy independence',
    text: 'Locally produced power reduces dependence on fossil fuels, steadies prices and makes communities more resilient.',
  },
];
