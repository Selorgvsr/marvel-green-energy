export const COMPANY = {
  name: 'Marvel Green Energy',
  legalName: 'Marvel Green Energy Ltd',
  addressLines: ['63, L.B. Road, Adyar,', 'Chennai, Tamil Nadu, India'],
  /** Registered office address with postcode, as shown on the About page. */
  officeLines: ['63, L.B. Road, Adyar,', 'Chennai 600020, Tamil Nadu, India'],
  mapUrl: 'https://goo.gl/maps/dfYWcXD5Upw',
  osmUrl: 'https://www.openstreetmap.org/search?query=L.B.%20Road%20Adyar%20Chennai',
  phones: [
    { display: '+91 94441 26240', href: 'tel:+919444126240' },
    { display: '+91 93617 88384', href: 'tel:+919361788384' },
  ],
  emails: {
    support: 'support@marvelgreenenergy.com',
    director: 'vsr@marvelgreenenergy.com',
  },
} as const;
