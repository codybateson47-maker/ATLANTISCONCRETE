import { Phone, Mail, MapPin, Facebook, ExternalLink } from 'lucide-react';
import { businessInfo } from '../data/business';

const services = [
  'Concrete Driveway Building',
  'Concrete Footings',
  'Concrete Leveling',
  'Concrete Parking Lot Building',
  'Concrete Repairs',
  'Concrete Sidewalk Building',
  'Demolition',
  'Driveway Installation',
  'Driveway Repairs',
  'Flooring',
  'Foundation Drainage',
  'Foundation Installation',
  'Foundation Raising',
  'Foundations',
  'General Paving',
  'General Repairs & Maintenance',
  'Retaining Walls',
  'Slab Foundation Building',
];

const areas = [
  'Delta',
  'Surrey',
  'Langley',
  'Mission',
  'Richmond',
  'Coquitlam',
  'Vancouver',
  'Abbotsford',
  'Port Moody',
  'White Rock',
  'Maple Ridge',
  'Pitt Meadows',
  'Port Coquitlam',
  'West Vancouver',
  'Metro Vancouver',
  'New Westminster',
  'North Vancouver',
  'Walnut Grove',
  'East Vancouver',
  'South Vancouver',
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div itemScope itemType="https://schema.org/LocalBusiness">
            <p className="font-heading text-lg font-semibold mb-4" itemProp="name">{businessInfo.name}</p>
            <p className="text-slate-400 mb-6" itemProp="description">
              {businessInfo.description}
            </p>
            <div className="flex gap-3 mb-6">
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-brand rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={businessInfo.social.trustedPros}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 bg-neutral-800 hover:bg-brand rounded-lg flex items-center justify-center gap-2 px-3 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">TrustedPros</span>
              </a>
            </div>
            <a
              href="#contact"
              className="inline-block bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-bold transition-colors"
            >
              Contact Us
            </a>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold mb-6">Our Services</p>
            <ul className="grid grid-cols-1 gap-y-1.5 text-sm">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-slate-400 hover:text-brand-light transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold mb-6">Service Areas</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {areas.map((area) => (
                <li key={area}>
                  <a href="#areas" className="text-slate-400 hover:text-brand-light transition-colors text-sm">
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold mb-6">Contact Us</p>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-brand-light transition-colors"
                  itemProp="telephone"
                >
                  <Phone className="w-5 h-5" />
                  {businessInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-brand-light transition-colors"
                  itemProp="email"
                >
                  <Mail className="w-5 h-5" />
                  {businessInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p itemProp="streetAddress">{businessInfo.address.street}</p>
                  <p>
                    <span itemProp="addressLocality">{businessInfo.address.city}</span>,{' '}
                    <span itemProp="addressRegion">{businessInfo.address.province}</span>{' '}
                    <span itemProp="postalCode">{businessInfo.address.postalCode}</span>
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              {currentYear} {businessInfo.name}. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              Serving Metro Vancouver & Lower Mainland
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
