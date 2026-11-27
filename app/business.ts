// Edit confirmed business details here. Shared by the page, navigation and metadata.
export const business = {
  name: 'Instalaundry Dry Cleaners',
  phone: '01582 559999',
  phoneHref: 'tel:+441582559999',
  whatsapp: '+44 7877 060836',
  whatsappHref: 'https://wa.me/447877060836',
  instagramHref: 'https://www.instagram.com/instalaundrydrycleaners/',
  address: '140 High Street South',
  town: 'Dunstable',
  postcode: 'LU6 3HR',
  hours: [
    { days: 'Monday to Friday', time: '9:00am - 6:00pm' },
    { days: 'Saturday', time: '9:00am - 5:00pm' },
    { days: 'Sunday', time: 'Closed' },
  ],
};
export const fullAddress = `${business.address}, ${business.town}, ${business.postcode}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
export const navigation = [
  { label: 'Services', href: '/#services' },
  { label: 'Our promise', href: '/#promise' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Visit us', href: '/#visit' },
];
