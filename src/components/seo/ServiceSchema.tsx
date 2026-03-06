import { businessInfo } from '../../data/business';

interface ServiceSchemaProps {
  serviceName: string;
  serviceDescription: string;
  location?: string;
}

export default function ServiceSchema({ serviceName, serviceDescription, location }: ServiceSchemaProps) {
  const baseUrl = businessInfo.url;
  const areaServed = location || 'Metro Vancouver';

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDescription,
    provider: {
      '@type': 'ConcreteContractor',
      name: businessInfo.name,
      telephone: businessInfo.phoneFormatted,
      email: businessInfo.email,
      url: baseUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address.street,
        addressLocality: businessInfo.address.city,
        addressRegion: businessInfo.address.province,
        postalCode: businessInfo.address.postalCode,
        addressCountry: businessInfo.address.countryCode,
      },
    },
    areaServed: {
      '@type': 'City',
      name: `${areaServed}, BC, Canada`,
    },
    serviceType: serviceName,
    termsOfService: 'Free estimates, no obligation',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
    />
  );
}
