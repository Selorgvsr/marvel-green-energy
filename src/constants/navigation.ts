import type { LinkItem, NavItem } from '@/types';
import { ROUTES } from './routes';

export const PRIMARY_NAV: NavItem[] = [
  { key: 'buy', label: 'Buy', to: ROUTES.buy },
  { key: 'sell', label: 'Sell', to: ROUTES.sell },
  { key: 'rooftop', label: 'Rooftop' },
  { key: 'solar', label: 'Solar Power Generation', to: ROUTES.solar },
  { key: 'battery', label: 'Battery Storage', to: ROUTES.battery },
  { key: 'projects', label: 'Projects', to: ROUTES.projects },
];

export const FOOTER_EXPLORE: LinkItem[] = [
  { label: 'Buy', to: ROUTES.buy },
  { label: 'Sell', to: ROUTES.sell },
  { label: 'Solar Power Generation', to: ROUTES.solar },
  { label: 'Battery Storage', to: ROUTES.battery },
  { label: 'Carbon Credit', to: ROUTES.carbon },
  { label: 'Projects', to: ROUTES.projects },
];

export const FOOTER_COMPANY: LinkItem[] = [
  { label: 'About Us', to: ROUTES.about },
  { label: 'Contact Us', to: ROUTES.contact },
  { label: 'Terms & Conditions', to: ROUTES.terms },
  { label: 'Privacy Policy', to: ROUTES.privacy },
];
