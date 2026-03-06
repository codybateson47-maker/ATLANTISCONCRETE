import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle, MapPin, Shield, Award, Clock, Star } from 'lucide-react';
import type { Location } from '../../data/locations';
import type { Service } from '../../data/services';
import { services } from '../../data/services';
import { businessInfo } from '../../data/business';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';
import ServiceSchema from '../seo/ServiceSchema';

interface LocationServicePageProps {
  location: Location;
  service: Service;
}

export default function LocationServicePage({ location, service }: LocationServicePageProps) {
  const otherServices = services.filter(s => s.slug !== service.slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-50">
      <LocalBusinessSchema location={{ name: location.name, slug: location.slug }} service={{ name: service.name, slug: service.slug }} />
      <ServiceSchema serviceName={service.name} serviceDescription={service.longDescription} location={location.name} />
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
            expert {service.name.toLowerCase()} services throughout {location.name} and the Lower Mainland.
            {location.description}.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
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
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">
                Professional {service.name} in {location.name}
              </h2>

              <div className="prose prose-lg max-w-none text-slate-600 mb-8">
                <p>{service.longDescription}</p>

                <p>
                  As the leading concrete contractor in {location.name}, we bring over 15 years of experience
                  to every project. Our team understands the unique soil conditions and climate challenges
                  of {location.name}, ensuring your concrete work is built to last through BC's varied weather.
                </p>

                <p>
                  Whether you need {service.name.toLowerCase()} for your home or business in {location.name},
                  Atlantis Concrete delivers exceptional results. We use premium materials, proven techniques,
                  and stand behind our work with comprehensive warranties.
                </p>
              </div>

              <h3 className="font-heading text-2xl font-bold text-slate-900 mb-4">
                Why Choose Our {service.name} Services in {location.name}?
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-12">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                    <CheckCircle className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="bg-brand/5 border border-brand/20 rounded-xl p-8 mb-12">
                <h3 className="font-heading text-2xl font-bold text-slate-900 mb-4">
                  Concrete Company in {location.name} You Can Trust
                </h3>
                <p className="text-slate-600 mb-6">
                  Atlantis Concrete has built a reputation as the most trusted concrete company in {location.name}.
                  Our commitment to quality workmanship, fair pricing, and excellent customer service has made us
                  the go-to choice for residential and commercial concrete projects throughout the area.
                </p>
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield className="w-7 h-7 text-brand" />
                    </div>
                    <p className="font-heading font-semibold text-slate-900">Fully Insured</p>
                  </div>
                  <div className="text-center">
                    <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="w-7 h-7 text-brand" />
                    </div>
                    <p className="font-heading font-semibold text-slate-900">15+ Years Experience</p>
                  </div>
                  <div className="text-center">
                    <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Star className="w-7 h-7 text-brand" />
                    </div>
                    <p className="font-heading font-semibold text-slate-900">5-Star Rated</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                  <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">
                    Contact Us
                  </h3>
                  <p className="text-slate-600 mb-6">
                    Ready to start your {service.name.toLowerCase()} project in {location.name}?
                    Contact us today for a free, no-obligation estimate.
                  </p>
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-4 rounded-lg font-bold transition-all mb-4"
                  >
                    <Phone className="w-5 h-5" />
                    {businessInfo.phone}
                  </a>
                  <Link
                    to="/#contact"
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-4 rounded-lg font-bold transition-all"
                  >
                    Contact Us Online
                  </Link>
                </div>

                <div className="bg-slate-900 rounded-xl p-6 text-white">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-brand-light" />
                    <span className="font-heading font-semibold">Quick Response</span>
                  </div>
                  <p className="text-slate-300 text-sm">
                    We respond to all inquiries within 24 hours. Most quotes provided within 48 hours
                    for {location.name} area projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-slate-900 mb-8 text-center">
            Other Concrete Services in {location.name}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/${location.slug}/${s.slug}`}
                className="group bg-slate-50 hover:bg-brand/5 border border-slate-200 hover:border-brand/30 rounded-xl p-6 transition-all"
              >
                <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-brand mb-2">
                  {s.name} in {location.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{s.shortDescription}</p>
                <span className="inline-flex items-center gap-1 text-brand font-medium text-sm">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to={`/${location.slug}`}
              className="inline-flex items-center gap-2 text-brand hover:text-brand-dark font-semibold"
            >
              View All Services in {location.name}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Ready to Start Your Project in {location.name}?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Get a free estimate from the best concrete contractor in {location.name}.
            We're ready to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-brand hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-dark/80 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
