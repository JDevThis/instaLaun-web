// Edit confirmed business details here. Shared by the page, navigation and metadata.
export const business = {
  name: 'Instalaundry Dry Cleaners',
  phone: '01582 559999',
  phoneHref: 'tel:+441582559999',
  address: '140 High St S',
  town: 'Dunstable',
  postcode: 'LU6 3HR',
  hours: [
    { days: 'Monday to Friday', time: '9:00am - 6:00pm' },
    { days: 'Saturday', time: '9:00am - 5:00pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
};
export const fullAddress = `${business.address}, ${business.town} ${business.postcode}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'Find us', href: '#find-us' },
];
// Replace src, alt and caption together when an original business photo is available.
export const heroImage = {
  src: '/images/garment-care.webp',
  alt: 'Illustrative arrangement of pressed cotton shirts and neatly folded fabrics in soft daylight',
  caption: 'Temporary illustrative image, AI-generated. Not a photograph of our shop.',
};
