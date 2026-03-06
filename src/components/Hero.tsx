import { ArrowRight, Phone, Shield, Award, Clock, MapPin } from 'lucide-react';
import { businessInfo } from '../data/business';

export default function Hero() {
  return (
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
            <span className="text-brand-light text-sm font-medium">Licensed & Insured Concrete Contractors</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            <span className="text-brand-light">Concrete Contractor</span> serving Langley, Greater Vancouver & The Lower Mainland
          </h1>

          <h2 className="text-xl sm:text-2xl text-slate-200 mb-8 leading-relaxed">
            Concrete Driveway Building | Concrete Sidewalk Building | Concrete Footings |
            Expert residential and commercial concrete solutions for The Lower Mainland, built to last 15+ years.
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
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
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="flex items-center gap-2 text-slate-200 mb-12">
            <MapPin className="w-5 h-5 text-brand-light" />
            <span>{businessInfo.address.street}, {businessInfo.address.city}, {businessInfo.address.province} {businessInfo.address.postalCode}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-brand-light" />
              </div>
              <div>
                <p className="font-heading font-semibold">Quality Assured</p>
                <p className="text-slate-400 text-sm">Premium materials</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-brand-light" />
              </div>
              <div>
                <p className="font-heading font-semibold">On-Time Delivery</p>
                <p className="text-slate-400 text-sm">Project deadlines met</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="w-12 h-12 bg-brand/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-brand-light" />
              </div>
              <div>
                <p className="font-heading font-semibold">Fully Insured</p>
                <p className="text-slate-400 text-sm">Complete peace of mind</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
