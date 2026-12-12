export const ROUTES = {
  home: '/',
  buy: '/buy',
  sell: '/sell',
  solar: '/solar-power-generation',
  agrivoltaics: '/agrivoltaics',
  battery: '/battery-storage',
  carbon: '/carbon-credits',
  projects: '/projects',
  /** Solar category pages, linked from each project's "Featured Stories". */
  industrialSolar: '/industrial-building-solar',
  officeSolar: '/office-building-solar',
  landSolar: '/entire-land-solar',
  about: '/about-us',
  contact: '/contact-us',
  terms: '/terms-and-conditions',
  privacy: '/privacy-policy',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

/** A project's own page, e.g. /projects/automotive-plant. */
export const projectRoute = (slug: string) => `${ROUTES.projects}/${slug}`;

/** Contact page with the enquiry type preselected (the design uses `?type=buy|sell`). */
export const contactRoute = (type?: 'buy' | 'sell') => (type ? `${ROUTES.contact}?type=${type}` : ROUTES.contact);
