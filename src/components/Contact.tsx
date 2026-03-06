import { Phone, Mail, MapPin, Clock, Facebook, ExternalLink } from 'lucide-react';
import { businessInfo } from '../data/business';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand/20 text-brand-light px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Contact Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Ready to start your concrete project? Reach out to us today.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="mb-8 rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83465.76697477247!2d-122.8462497!3d49.1776859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485cf55594bdea7%3A0xfbc11d23cfadb279!2sAtlantis%20Concrete!5e0!3m2!1sen!2sca!4v1709312400000!5m2!1sen!2sca"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Atlantis Concrete Location"
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-neutral-800/50 rounded-2xl p-8">
              <h3 className="font-heading text-xl font-semibold text-white mb-8">Contact Information</h3>

              <div className="space-y-6" itemScope itemType="https://schema.org/LocalBusiness">
                <meta itemProp="name" content={businessInfo.name} />
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-start gap-4 group"
                  itemProp="telephone"
                >
                  <div className="w-14 h-14 bg-brand rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Phone</p>
                    <p className="text-white text-lg font-medium group-hover:text-brand-light transition-colors">
                      {businessInfo.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-start gap-4 group"
                  itemProp="email"
                >
                  <div className="w-14 h-14 bg-brand rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Email</p>
                    <p className="text-white text-lg font-medium group-hover:text-brand-light transition-colors">
                      {businessInfo.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <div className="w-14 h-14 bg-brand rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Address</p>
                    <p className="text-white text-lg font-medium" itemProp="streetAddress">
                      {businessInfo.address.street}
                    </p>
                    <p className="text-slate-400">
                      <span itemProp="addressLocality">{businessInfo.address.city}</span>,{' '}
                      <span itemProp="addressRegion">{businessInfo.address.province}</span>{' '}
                      <span itemProp="postalCode">{businessInfo.address.postalCode}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-brand rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Hours</p>
                    <p className="text-white text-lg font-medium">Mon-Fri: {businessInfo.hours.weekdays}</p>
                    <p className="text-slate-400">Sat: {businessInfo.hours.saturday}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800/50 rounded-2xl p-8 flex flex-col">
              <h3 className="font-heading text-xl font-semibold text-white mb-8">Follow Us</h3>

              <div className="space-y-4 flex-1">
                <a
                  href={businessInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-neutral-700/50 hover:bg-brand rounded-xl transition-colors group"
                  itemProp="sameAs"
                >
                  <div className="w-12 h-12 bg-neutral-600 group-hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                    <Facebook className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Facebook</p>
                    <p className="text-slate-400 text-sm group-hover:text-white/70 transition-colors">@atlantisconcrete</p>
                  </div>
                </a>

                <a
                  href={businessInfo.social.trustedPros}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-neutral-700/50 hover:bg-brand rounded-xl transition-colors group"
                  itemProp="sameAs"
                >
                  <div className="w-12 h-12 bg-neutral-600 group-hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">TrustedPros</p>
                    <p className="text-slate-400 text-sm group-hover:text-white/70 transition-colors">View our reviews</p>
                  </div>
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-neutral-700">
                <p className="text-slate-400 text-center">
                  Serving Metro Vancouver & Lower Mainland
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
