export const businessInfo = {
  name: 'Atlantis Concrete',
  legalName: 'Atlantis Concrete Ltd.',
  description: 'Professional concrete contractor providing repair, forming, placing, and finishing services for residential and commercial projects throughout Metro Vancouver and the Lower Mainland.',

  phone: '604-786-0884',
  phoneFormatted: '+1-604-786-0884',
  phoneE164: '+16047860884',

  email: 'office@atlantisconcrete.ca',

  address: {
    street: '20771 Duncan Way',
    city: 'Langley',
    province: 'BC',
    postalCode: 'V3A 9L4',
    country: 'Canada',
    countryCode: 'CA',
  },

  geo: {
    latitude: 49.1042,
    longitude: -122.6604,
  },

  hours: {
    weekdays: '7:00 AM - 7:00 PM',
    saturday: '8:00 AM - 2:00 PM',
    sunday: 'Closed',
    openingHoursSpecification: [
      { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '19:00' },
      { dayOfWeek: ['Saturday'], opens: '08:00', closes: '14:00' },
    ],
  },

  social: {
    facebook: 'https://www.facebook.com/atlantisconcrete/',
    trustedPros: 'https://trustedpros.ca/company/atlantis-concrete',
  },

  logo: 'https://i.imgur.com/fvir64W.png',

  url: 'https://atlantisconcrete.ca',

  priceRange: '$$',

  serviceArea: [
    'Metro Vancouver',
    'Lower Mainland',
    'Vancouver',
    'Surrey',
    'Burnaby',
    'Richmond',
    'Langley',
    'Delta',
    'Coquitlam',
    'Port Coquitlam',
    'Port Moody',
    'New Westminster',
    'North Vancouver',
    'West Vancouver',
    'Maple Ridge',
    'Pitt Meadows',
    'White Rock',
    'Abbotsford',
    'Mission',
  ],

  services: [
    'Concrete Repair',
    'Concrete Forming',
    'Concrete Placing',
    'Concrete Finishing',
    'Residential Concrete',
    'Commercial Concrete',
    'Driveways',
    'Foundations',
    'Sidewalks',
    'Patios',
    'Retaining Walls',
  ],

  stats: {
    yearsExperience: '15+',
    projectsCompleted: '500+',
    rating: 5.0,
    satisfactionRate: '100%',
  },
} as const;

export type BusinessInfo = typeof businessInfo;
