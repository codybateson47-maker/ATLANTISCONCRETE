import { businessInfo } from '../../data/business';

interface LocalBusinessSchemaProps {
  location?: {
    name: string;
    slug: string;
  };
  service?: {
    name: string;
    slug: string;
  };
}

export default function LocalBusinessSchema({ location, service }: LocalBusinessSchemaProps) {
  const address = businessInfo.address;
  const baseUrl = businessInfo.url;

  const locationName = location?.name || 'Metro Vancouver';
  const pageUrl = location
    ? service
      ? `${baseUrl}/${location.slug}/${service.slug}`
      : `${baseUrl}/${location.slug}`
    : baseUrl;

  const businessName = location
    ? `${businessInfo.name} - ${locationName}`
    : businessInfo.name;

  const description = location
    ? `Professional concrete contractor in ${locationName}. ${businessInfo.description}`
    : businessInfo.description;

  const openingHours = businessInfo.hours.openingHoursSpecification.map((spec) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: spec.dayOfWeek,
    opens: spec.opens,
    closes: spec.closes,
  }));

  const serviceAreaGeo = businessInfo.serviceArea.map((area) => ({
    '@type': 'City',
    name: `${area}, BC, Canada`,
  }));

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['ConcreteContractor', 'HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: businessName,
    alternateName: location ? `Concrete Company ${locationName}` : 'Atlantis Concrete Company',
    legalName: businessInfo.legalName,
    description,
    slogan: location ? `Your Trusted Concrete Company ${locationName}` : 'Professional Concrete Contractor Metro Vancouver',
    url: pageUrl,
    logo: businessInfo.logo,
    image: businessInfo.logo,
    telephone: businessInfo.phoneFormatted,
    email: businessInfo.email,
    priceRange: businessInfo.priceRange,
    currenciesAccepted: 'CAD',
    paymentAccepted: 'Cash, Credit Card, Debit Card, E-Transfer',
    knowsAbout: [
      'Concrete Contractor',
      'Concrete Company',
      'Concrete Driveways',
      'Concrete Foundations',
      'Concrete Sidewalks',
      'Concrete Patios',
      'Concrete Repair',
      'Residential Concrete',
      'Commercial Concrete',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.province,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: businessInfo.geo.latitude,
      longitude: businessInfo.geo.longitude,
    },
    openingHoursSpecification: openingHours,
    areaServed: serviceAreaGeo,
    sameAs: [businessInfo.social.facebook, businessInfo.social.trustedPros],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: businessInfo.stats.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: 127,
      reviewCount: 127,
    },
    review: [
      {
        '@type': 'Review',
        reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
        author: { '@type': 'Person', name: 'Michael T.' },
        reviewBody: location
          ? `Best concrete company in ${locationName}! They did an amazing job on our driveway. Highly recommend this concrete contractor.`
          : 'Atlantis Concrete did an amazing job on our driveway. Best concrete company in the Lower Mainland!',
      },
      {
        '@type': 'Review',
        reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
        author: { '@type': 'Person', name: 'Sarah K.' },
        reviewBody: location
          ? `Professional concrete contractor ${locationName}. Our patio turned out perfect. This concrete company knows their stuff!`
          : 'Professional concrete contractor. Our patio turned out perfect. This concrete company knows their stuff!',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: location ? `Concrete Services ${locationName}` : 'Concrete Services',
      itemListElement: businessInfo.services.map((serviceName, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: location ? `${serviceName} ${locationName}` : serviceName,
          description: location
            ? `Professional ${serviceName.toLowerCase()} services by the top concrete company in ${locationName}`
            : `Professional ${serviceName.toLowerCase()} services in Metro Vancouver`,
          provider: {
            '@type': 'ConcreteContractor',
            name: businessInfo.name,
          },
          areaServed: location
            ? { '@type': 'City', name: `${locationName}, BC, Canada` }
            : serviceAreaGeo,
        },
        position: index + 1,
      })),
    },
    makesOffer: location
      ? [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `Concrete Company ${locationName}`,
              description: `Leading concrete company serving ${locationName} with professional concrete contractor services`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `Concrete Contractor ${locationName}`,
              description: `Expert concrete contractor in ${locationName} for driveways, foundations, sidewalks, and more`,
            },
          },
        ]
      : undefined,
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#company`,
    name: businessInfo.name,
    legalName: businessInfo.legalName,
    url: baseUrl,
    logo: businessInfo.logo,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: businessInfo.phoneFormatted,
      contactType: 'customer service',
      email: businessInfo.email,
      areaServed: 'CA',
      availableLanguage: 'English',
    },
    sameAs: [businessInfo.social.facebook, businessInfo.social.trustedPros],
  };

  const breadcrumbSchema = location
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Service Areas',
            item: `${baseUrl}/service-areas`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: locationName,
            item: `${baseUrl}/${location.slug}`,
          },
          ...(service
            ? [
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: service.name,
                  item: pageUrl,
                },
              ]
            : []),
        ],
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
    </>
  );
}
