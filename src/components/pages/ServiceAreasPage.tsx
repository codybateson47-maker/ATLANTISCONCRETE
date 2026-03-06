import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { locations } from '../../data/locations';
import { businessInfo } from '../../data/business';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';

export default function ServiceAreasPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <LocalBusinessSchema />
      <section className="relative bg-slate-900 py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Areas We Serve
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Atlantis Concrete proudly serves the Greater Vancouver area and Lower Mainland.
            Find your location below to learn more about our concrete services in your area.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {locations.map((location) => (
              <Link
                key={location.slug}
                to={`/${location.slug}`}
                className="group bg-white hover:bg-brand/5 border border-slate-200 hover:border-brand/30 rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-brand/20 transition-colors">
                    <MapPin className="w-5 h-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-brand transition-colors mb-1">
                      {location.name}
                    </h3>
                    <p className="text-slate-600 text-sm mb-3">{location.description}</p>
                    <span className="inline-flex items-center gap-1 text-brand font-medium text-sm">
                      View Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Don't See Your Area?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            We may still be able to help! Contact us to discuss your project location.
          </p>
          <a
            href={`tel:${businessInfo.phone}`}
            className="inline-flex items-center justify-center gap-2 bg-white text-brand hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition-all"
          >
            <Phone className="w-5 h-5" />
            Call {businessInfo.phone}
          </a>
        </div>
      </section>
    </div>
  );
}
