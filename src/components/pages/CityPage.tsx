import { ArrowRight, Phone, Shield, Award, Clock, CheckCircle, MapPin, Star, Hammer, Building2, Home, Wrench } from 'lucide-react';
import { businessInfo } from '../../data/business';
import type { Location } from '../../data/locations';
import Services from '../Services';
import ServiceAreas from '../ServiceAreas';
import About from '../About';
import Gallery from '../Gallery';
import Contact from '../Contact';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';

interface CityPageProps {
  location: Location;
}

export default function CityPage({ location }: CityPageProps) {
  const city = location.name;

  return (
    <>
      <LocalBusinessSchema location={{ name: location.name, slug: location.slug }} />

      <section id="home" className="relative min-h-[90vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-brand/20 border border-brand/30 rounded-full px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-brand-light" />
              <span className="text-brand-light text-sm font-medium">Licensed Concrete Company {city}</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              <span className="text-brand-light">Concrete Contractor {city}</span> - Top Rated Concrete Company
            </h1>

            <h2 className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
              Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings | Looking for a reliable concrete company in {city}? Atlantis Concrete is your trusted concrete contractor {city} for driveways, sidewalks, foundations & more. 15+ years experience.
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={`tel:${businessInfo.phone}`}
                className="font-heading inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:translate-y-[-2px] hover:shadow-lg"
              >
                <Phone className="w-5 h-5" />
                {businessInfo.phone}
              </a>
              <a
                href="#contact"
                className="font-heading inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg font-bold text-lg transition-all backdrop-blur-sm"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 text-white">
                <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-brand-light" />
                </div>
                <div>
                  <p className="font-heading font-semibold">Top Concrete Company</p>
                  <p className="text-slate-400 text-sm">{city} BC</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-brand-light" />
                </div>
                <div>
                  <p className="font-heading font-semibold">Fast Service</p>
                  <p className="text-slate-400 text-sm">On-time delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-brand-light" />
                </div>
                <div>
                  <p className="font-heading font-semibold">Fully Insured</p>
                  <p className="text-slate-400 text-sm">Licensed contractor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings | Why Choose Our Concrete Company {city}?
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              As the leading concrete contractor {city}, we deliver exceptional quality, reliability, and value on every project. Our concrete company serves {city} and surrounding areas with professional concrete services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">Top Rated Concrete Contractor {city}</h3>
              <p className="text-slate-600">5-star rated concrete company in {city} with over 500 completed projects and 100% customer satisfaction.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Hammer className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">Expert Concrete Company</h3>
              <p className="text-slate-600">Our {city} concrete contractors have 15+ years of experience in residential and commercial concrete work.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">Licensed & Insured</h3>
              <p className="text-slate-600">Fully licensed concrete contractor in {city}. Our concrete company carries full liability insurance for your protection.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">Local {city} Experts</h3>
              <p className="text-slate-600">As a local concrete company {city}, we understand the climate and soil conditions unique to the area.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings | Professional Concrete Contractor {city} Services
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Atlantis Concrete is the premier concrete company {city} residents trust for all their concrete needs. As an established concrete contractor in {city}, we specialize in:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Driveways {city}</p>
                    <p className="text-sm text-slate-600">Custom driveway installation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Foundations {city}</p>
                    <p className="text-sm text-slate-600">Residential & commercial</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Sidewalks {city}</p>
                    <p className="text-sm text-slate-600">Walkways & paths</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Patios {city}</p>
                    <p className="text-sm text-slate-600">Outdoor living spaces</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Repair {city}</p>
                    <p className="text-sm text-slate-600">Crack & damage repair</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">Retaining Walls {city}</p>
                    <p className="text-sm text-slate-600">Structural & decorative</p>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Get a Free Quote from {city}'s Top Concrete Contractor
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <h3 className="font-heading text-2xl font-bold text-slate-900 mb-6">
                Concrete Company {city} - Service Highlights
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Home className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Residential Concrete Contractor {city}</p>
                    <p className="text-sm text-slate-600">Driveways, patios, walkways, and home foundations by your local {city} concrete company.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Commercial Concrete Company {city}</p>
                    <p className="text-sm text-slate-600">Parking lots, warehouse floors, and commercial foundations. Trusted concrete contractor {city} businesses rely on.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Concrete Repair Services {city}</p>
                    <p className="text-sm text-slate-600">Expert concrete repair by the top concrete company in {city}. We fix cracks, spalling, and damage.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
              Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings | Trusted Concrete Contractor {city} - By The Numbers
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Our concrete company {city} has built a reputation for excellence. See why we're the preferred concrete contractor in {city}.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="font-heading text-5xl font-bold text-brand-light mb-2">15+</p>
              <p className="text-slate-300">Years as {city} Concrete Contractor</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-5xl font-bold text-brand-light mb-2">500+</p>
              <p className="text-slate-300">Concrete Projects in {city}</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-5xl font-bold text-brand-light mb-2">5.0</p>
              <p className="text-slate-300">Star Rated Concrete Company</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-5xl font-bold text-brand-light mb-2">100%</p>
              <p className="text-slate-300">Satisfaction Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-8 text-center">
            Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings | About Our Concrete Company {city}
          </h2>
          <div className="prose prose-lg max-w-4xl mx-auto text-slate-600">
            <p>
              <strong>Atlantis Concrete</strong> is the leading <strong>concrete company {city}</strong> homeowners and businesses trust for quality concrete work. As an experienced <strong>concrete contractor {city}</strong>, we've been serving the community for over 15 years with professional concrete services.
            </p>
            <p>
              When you search for a "<strong>concrete company {city}</strong>" or "<strong>concrete contractor {city}</strong>", you want to find a reliable team that delivers exceptional results. That's exactly what Atlantis Concrete provides. Our <strong>{city} concrete company</strong> specializes in driveways, foundations, sidewalks, patios, and all types of concrete work.
            </p>
            <p>
              As your local <strong>concrete contractor in {city}</strong>, we understand the unique requirements of construction in British Columbia. Our <strong>concrete company serves {city}</strong> and the surrounding Lower Mainland with the highest quality materials and workmanship.
            </p>
            <p>
              Choose Atlantis Concrete - the <strong>concrete company {city}</strong> residents recommend. Contact our <strong>{city} concrete contractor</strong> team today for a free estimate on your next project.
            </p>
          </div>
        </div>
      </section>

      <Services />
      <ServiceAreas />
      <About />
      <Gallery />
      <Contact />
    </>
  );
}
