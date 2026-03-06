import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle, MapPin, Shield, Award, Clock, Star, Building2 } from 'lucide-react';
import type { Location } from '../../data/locations';
import { services } from '../../data/services';
import { locations } from '../../data/locations';
import { businessInfo } from '../../data/business';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';

interface LocationPageProps {
  location: Location;
}

export default function LocationPage({ location }: LocationPageProps) {
  const nearbyLocations = locations
    .filter(l => l.slug !== location.slug)
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-50">
      <LocalBusinessSchema location={{ name: location.name, slug: location.slug }} />
      <section className="relative bg-slate-900 py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-brand-light mb-4">
            <MapPin className="w-5 h-5" />
            <span className="font-medium">{location.name}, BC</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Concrete Contractor in{' '}
            <span className="text-brand-light">{location.name}</span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-3xl leading-relaxed">
            Looking for a reliable concrete company in {location.name}? Atlantis Concrete provides
            expert residential and commercial concrete solutions throughout {location.name} and the Lower Mainland.
            {' '}{location.description}.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={`tel:${businessInfo.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">15+</div>
              <div className="text-slate-400 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-slate-400 text-sm">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">5.0</div>
              <div className="text-slate-400 text-sm">Star Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-1">100%</div>
              <div className="text-slate-400 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Concrete Services in {location.name}
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              From driveways to foundations, we offer comprehensive concrete solutions
              for homes and businesses in {location.name}.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/${location.slug}/${service.slug}`}
                className="group bg-white hover:bg-brand/5 border border-slate-200 hover:border-brand/30 rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand/20 transition-colors">
                  <Building2 className="w-6 h-6 text-brand" />
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-brand mb-2 transition-colors">
                  {service.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{service.shortDescription}</p>
                <span className="inline-flex items-center gap-1 text-brand font-medium text-sm">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">
                Why Choose Atlantis Concrete in {location.name}?
              </h2>

              <div className="prose prose-lg text-slate-600 mb-8">
                <p>
                  As the leading concrete company in {location.name}, Atlantis Concrete brings
                  over 15 years of experience to every project. We understand the unique soil
                  conditions, drainage requirements, and climate challenges specific to {location.name},
                  ensuring your concrete work is built to last.
                </p>
                <p>
                  Our team of skilled professionals is committed to delivering exceptional
                  craftsmanship, using only premium materials and proven techniques. Whether
                  you need a new driveway, foundation repair, or decorative concrete work,
                  we treat every project with the same dedication to quality.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Licensed and fully insured contractors',
                  'Free, no-obligation estimates',
                  'Premium materials with manufacturer warranties',
                  'On-time project completion guaranteed',
                  'Clean job sites and professional crews',
                  'Competitive pricing with no hidden fees'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-7 h-7 text-brand" />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 mb-1">Fully Insured</h3>
                  <p className="text-slate-600 text-sm">Complete liability coverage</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-7 h-7 text-brand" />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 mb-1">15+ Years</h3>
                  <p className="text-slate-600 text-sm">Industry experience</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-7 h-7 text-brand" />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 mb-1">5-Star Rated</h3>
                  <p className="text-slate-600 text-sm">Verified reviews</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                  <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-7 h-7 text-brand" />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 mb-1">Quick Response</h3>
                  <p className="text-slate-600 text-sm">24-hour quotes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-slate-900 mb-8 text-center">
            Also Serving Nearby Areas
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbyLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={`/${loc.slug}`}
                className="flex items-center gap-3 bg-white hover:bg-brand/5 border border-slate-200 hover:border-brand/30 rounded-lg p-4 transition-all"
              >
                <MapPin className="w-5 h-5 text-brand" />
                <div>
                  <span className="font-heading font-semibold text-slate-900">
                    Concrete Contractor in {loc.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-2 text-brand hover:text-brand-dark font-semibold"
            >
              View All Service Areas
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Get Your Free Estimate in {location.name}
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Ready to start your concrete project? Contact the best concrete contractor in {location.name}
            {' '}for a free, no-obligation quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-brand hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-dark/80 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Request Quote Online
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
