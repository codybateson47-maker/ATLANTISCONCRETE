import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { Service, services } from '../../data/services';
import { ServiceArticle, serviceArticles } from '../../data/serviceArticles';
import { businessInfo } from '../../data/business';
import { locations } from '../../data/locations';

interface ServicePageProps {
  service: Service;
}

export default function ServicePage({ service }: ServicePageProps) {
  const article = serviceArticles[service.slug];

  if (!article) {
    return <DefaultServicePage service={service} />;
  }

  return <ArticleServicePage service={service} article={article} />;
}

function ArticleServicePage({ service, article }: { service: Service; article: ServiceArticle }) {
  const relatedServices = article.relatedServices
    .map(slug => services.find(s => s.slug === slug))
    .filter((s): s is Service => s !== undefined);

  const featuredLocations = locations.slice(0, 6);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex justify-center mb-6">
            <ol className="flex items-center space-x-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link to="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li>/</li>
              <li className="text-brand">{service.name}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {article.title}
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            {article.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg shadow-brand/25"
            >
              <Phone className="w-5 h-5" />
              Call {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg backdrop-blur-sm transition-all duration-300 border border-white/20"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <article className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-slate max-w-none">
            {article.content.map((section, index) => (
              <ArticleSection key={index} section={section} />
            ))}
          </div>
        </div>
      </article>

      {relatedServices.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-slate-800 mb-8 text-center">
              Related Services
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((relatedService) => (
                <Link
                  key={relatedService.slug}
                  to={`/services/${relatedService.slug}`}
                  className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100"
                >
                  <h3 className="font-heading text-xl font-semibold text-slate-800 mb-2 group-hover:text-brand transition-colors">
                    {relatedService.name}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {relatedService.shortDescription}
                  </p>
                  <span className="inline-flex items-center text-brand font-medium">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 mb-4 text-center">
            {service.name} Service Areas
          </h2>
          <p className="text-slate-600 text-center mb-8 max-w-2xl mx-auto">
            We provide professional {service.name.toLowerCase()} services throughout Metro Vancouver and the Lower Mainland.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredLocations.map((location) => (
              <Link
                key={location.slug}
                to={`/${location.slug}/${service.slug}`}
                className="group flex items-center gap-2 p-4 bg-slate-50 rounded-lg hover:bg-brand hover:text-white transition-all duration-300"
              >
                <MapPin className="w-4 h-4 text-brand group-hover:text-white transition-colors" />
                <span className="font-medium text-slate-700 group-hover:text-white transition-colors">
                  {location.name}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/service-areas"
              className="inline-flex items-center text-brand hover:text-brand-dark font-medium transition-colors"
            >
              View All Service Areas
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your {service.name} Project?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Contact Atlantis Concrete today for a free consultation and estimate. Our experienced team is ready to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              Request Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleSection({ section }: { section: ServiceArticle['content'][0] }) {
  switch (section.type) {
    case 'heading':
      return (
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-800 mt-12 mb-6">
          {section.content}
        </h2>
      );
    case 'subheading':
      return (
        <h3 className="font-heading text-xl sm:text-2xl font-semibold text-slate-700 mt-8 mb-4">
          {section.content}
        </h3>
      );
    case 'paragraph':
      return (
        <p className="text-slate-600 leading-relaxed mb-6">
          {section.content}
        </p>
      );
    case 'list':
      return (
        <div className="my-8">
          <h4 className="font-semibold text-slate-800 mb-4">{section.content}</h4>
          <ul className="space-y-3">
            {section.items?.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                <span className="text-slate-600">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'callout':
      return (
        <div className="my-8 p-6 bg-brand/5 border-l-4 border-brand rounded-r-lg">
          <p className="text-slate-700 font-medium">
            {section.content}
          </p>
        </div>
      );
    default:
      return null;
  }
}

function DefaultServicePage({ service }: { service: Service }) {
  const featuredLocations = locations.slice(0, 6);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex justify-center mb-6">
            <ol className="flex items-center space-x-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link to="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li>/</li>
              <li className="text-brand">{service.name}</li>
            </ol>
          </nav>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            {service.name}
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            {service.longDescription}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg shadow-brand/25"
            >
              <Phone className="w-5 h-5" />
              Call {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg backdrop-blur-sm transition-all duration-300 border border-white/20"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 mb-8">
            Why Choose Atlantis Concrete for {service.name}?
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" />
                <span className="text-slate-600 text-lg">{benefit}</span>
              </div>
            ))}
          </div>
          <div className="prose prose-lg prose-slate max-w-none">
            <p>
              At Atlantis Concrete, we bring over 15 years of experience to every {service.name.toLowerCase()} project.
              Our skilled team understands the unique requirements of concrete work in Metro Vancouver's climate,
              ensuring lasting results that exceed your expectations.
            </p>
            <p>
              We use only premium materials and proven techniques to deliver superior outcomes. From initial
              consultation through project completion, our commitment to quality and customer satisfaction
              drives everything we do.
            </p>
            <p>
              Contact us today to discuss your {service.name.toLowerCase()} needs and receive a free, no-obligation
              estimate. We serve homeowners and businesses throughout the Lower Mainland, including Vancouver,
              Surrey, Burnaby, Langley, and surrounding communities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 mb-4 text-center">
            {service.name} Service Areas
          </h2>
          <p className="text-slate-600 text-center mb-8 max-w-2xl mx-auto">
            We provide professional {service.name.toLowerCase()} services throughout Metro Vancouver and the Lower Mainland.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredLocations.map((location) => (
              <Link
                key={location.slug}
                to={`/${location.slug}/${service.slug}`}
                className="group flex items-center gap-2 p-4 bg-white rounded-lg hover:bg-brand hover:text-white transition-all duration-300 shadow-sm"
              >
                <MapPin className="w-4 h-4 text-brand group-hover:text-white transition-colors" />
                <span className="font-medium text-slate-700 group-hover:text-white transition-colors">
                  {location.name}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/service-areas"
              className="inline-flex items-center text-brand hover:text-brand-dark font-medium transition-colors"
            >
              View All Service Areas
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your {service.name} Project?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Contact Atlantis Concrete today for a free consultation and estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${businessInfo.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              {businessInfo.phone}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              Request Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
