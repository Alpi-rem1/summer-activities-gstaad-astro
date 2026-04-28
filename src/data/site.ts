// Central site configuration — single source of truth for SEO, structured data,
// header/footer, contact blocks, and social links.

export const site = {
  name: 'Summer Activities Gstaad',
  legalName: 'Swiss Ski School Rougemont',
  shortName: 'Swiss Ski School Rougemont',
  monogram: 'SR',
  tagline:
    'Summer Activities Gstaad. Explore the Swiss Alps with our unforgettable outdoor activities in Gstaad and Rougemont.',
  url: 'https://summer-activities-gstaad.ch',
  locale: 'en_CH',
  language: 'en',
  defaultOgImage:
    'https://raw.githubusercontent.com/Alpi-rem1/gstaad-activity-photos/main/187_print-7791.jpg',
  contact: {
    streetAddress: 'Route des Planards 4, Case Postale 26',
    postalCode: '1659',
    city: 'Rougemont',
    region: 'Vaud',
    country: 'Switzerland',
    countryCode: 'CH',
    telephone: '+41269298000',
    telephoneDisplay: '+41 26 929 80 00',
    email: 'info@skischoolrougemont.ch',
    openingHours: 'Mo-Su 07:00-22:00',
    openingHoursDisplay: 'Monday – Sunday : 7:00 – 22:00',
  },
  geo: {
    latitude: 46.4952,
    longitude: 7.1589,
  },
  social: {
    instagram: 'https://www.instagram.com/skischool_rougemont/',
    facebook: 'https://www.facebook.com/skischoolrougemont/',
    googleReviews: 'https://share.google/yP6rFz5z5fDIknAyh',
  },
  navigation: [
    { label: 'The House', href: '/who-we-are' },
    { label: 'Experiences', href: '/activities' },
    { label: 'Contact', href: '/contact' },
  ],
  cta: {
    label: 'Enquire',
    href: '/contact',
  },
};

export type Site = typeof site;
