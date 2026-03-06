import { Link } from 'react-router-dom';
import { Home, Building2, ArrowRight } from 'lucide-react';
import { services } from '../data/services';

const projectTypes = [
  {
    icon: Home,
    title: 'Residential',
    items: ['Driveways', 'Patios & Walkways', 'Pool Decks', 'Garage Floors', 'Foundations', 'Retaining Walls'],
  },
  {
    icon: Building2,
    title: 'Commercial',
    items: ['Parking Lots', 'Warehouse Floors', 'Loading Docks', 'Sidewalks', 'Building Foundations', 'Industrial Slabs'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Complete Concrete Solutions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From repair to finishing, we handle every aspect of concrete work with precision and expertise.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="font-heading text-xl font-bold text-slate-800 mb-6 text-center">
            All Services We Offer
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="flex items-center gap-2 text-slate-700 hover:text-brand transition-colors group"
              >
                <div className="w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0 group-hover:scale-125 transition-transform" />
                <span className="text-sm">{service.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-black rounded-3xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
              Serving All Project Types
            </h3>
            <p className="text-slate-400">
              Whether you need work done at home or for your business, we have the expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectTypes.map((type) => (
              <div key={type.title} className="bg-neutral-800/50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-brand rounded-lg flex items-center justify-center">
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-heading text-xl font-semibold text-white">{type.title}</h4>
                </div>
                <ul className="grid grid-cols-2 gap-3">
                  {type.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-300">
                      <ArrowRight className="w-4 h-4 text-brand-light" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
