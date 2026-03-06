import { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Facebook, ChevronDown, Phone, MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { businessInfo } from '../data/business';
import { locations } from '../data/locations';
import { services } from '../data/services';

const serviceAreasGrouped = [
  {
    region: 'Metro Vancouver',
    cities: ['Vancouver', 'East Vancouver', 'South Vancouver', 'Richmond', 'New Westminster'],
  },
  {
    region: 'Surrey & South',
    cities: ['Surrey', 'Delta', 'White Rock'],
  },
  {
    region: 'Tri-Cities',
    cities: ['Coquitlam', 'Port Coquitlam', 'Port Moody'],
  },
  {
    region: 'North Shore',
    cities: ['West Vancouver', 'North Vancouver'],
  },
  {
    region: 'Fraser Valley',
    cities: ['Langley', 'Walnut Grove', 'Maple Ridge', 'Pitt Meadows', 'Abbotsford', 'Mission'],
  },
];

function getSlugForCity(cityName: string): string {
  const loc = locations.find(l => l.name === cityName);
  return loc ? loc.slug : cityName.toLowerCase().replace(/\s+/g, '-');
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [areasDropdownOpen, setAreasDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const currentLocation = useLocation();
  const isHomePage = currentLocation.pathname === '/';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAreasDropdownOpen(false);
      }
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNavHref = (hash: string) => (isHomePage ? hash : `/${hash}`);

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-black text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4 lg:gap-6">
            <span className="hidden lg:inline font-semibold text-white">{businessInfo.name}</span>
            <span className="hidden lg:inline text-slate-400">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5" />
              <span>{businessInfo.address.street}, {businessInfo.address.city}, {businessInfo.address.province}</span>
            </div>
            <span className="hidden md:inline text-slate-400">|</span>
            <a href={`tel:${businessInfo.phone}`} className="flex items-center gap-1.5 hover:text-brand-light transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>{businessInfo.phone}</span>
            </a>
            <a href={`mailto:${businessInfo.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-brand-light transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>{businessInfo.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={businessInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brand-light transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={businessInfo.social.trustedPros} target="_blank" rel="noopener noreferrer" className="hover:text-brand-light transition-colors text-xs font-medium">
              TrustedPros
            </a>
          </div>
        </div>
      </div>

      <header className="bg-white shadow-md h-[72px] lg:h-[96px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-1 lg:py-2">
            <Link to="/" className="flex items-center">
              <img
                src={businessInfo.logo}
                alt={businessInfo.name}
                className="w-auto header-logo"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/" className="font-heading text-slate-600 hover:text-brand font-medium transition-colors">
                Home
              </Link>
              <div className="relative" ref={servicesDropdownRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setServicesDropdownOpen(prev => !prev);
                    setAreasDropdownOpen(false);
                  }}
                  className="font-heading text-slate-600 hover:text-brand font-medium transition-colors flex items-center gap-1"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {servicesDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-[99]"
                      onClick={() => setServicesDropdownOpen(false)}
                    />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[100]">
                      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-6 min-w-[500px] max-h-[70vh] overflow-y-auto">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="text-slate-600 hover:text-brand text-sm transition-colors block py-1.5 hover:translate-x-1 transform duration-150"
                            >
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setAreasDropdownOpen(prev => !prev);
                    setServicesDropdownOpen(false);
                  }}
                  className="font-heading text-slate-600 hover:text-brand font-medium transition-colors flex items-center gap-1"
                >
                  Areas We Serve
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${areasDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {areasDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-[99]"
                      onClick={() => setAreasDropdownOpen(false)}
                    />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[100]">
                      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-6 min-w-[620px]">
                        <div className="grid grid-cols-3 gap-6">
                          {serviceAreasGrouped.map((area) => (
                            <div key={area.region}>
                              <h4 className="font-heading font-bold text-slate-900 mb-2 text-xs uppercase tracking-wider">{area.region}</h4>
                              <ul className="space-y-1">
                                {area.cities.map((city) => (
                                  <li key={city}>
                                    <Link
                                      to={`/${getSlugForCity(city)}`}
                                      onClick={() => setAreasDropdownOpen(false)}
                                      className="text-slate-600 hover:text-brand text-sm transition-colors block py-0.5 hover:translate-x-1 transform duration-150"
                                    >
                                      {city}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <Link
                            to="/service-areas"
                            onClick={() => setAreasDropdownOpen(false)}
                            className="text-brand hover:text-brand-dark font-medium text-sm transition-colors"
                          >
                            View All Service Areas
                          </Link>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <a href={getNavHref('#about')} className="font-heading text-slate-600 hover:text-brand font-medium transition-colors">
                About
              </a>
              <a href={getNavHref('#gallery')} className="font-heading text-slate-600 hover:text-brand font-medium transition-colors">
                Gallery
              </a>
              <a href={getNavHref('#contact')} className="font-heading text-slate-600 hover:text-brand font-medium transition-colors">
                Contact
              </a>
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a href={getNavHref('#contact')} className="font-heading bg-brand hover:bg-brand-dark text-white px-5 py-2 rounded-lg font-bold transition-colors text-sm">
                Contact Us
              </a>
            </div>

            <button className="lg:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t max-h-[80vh] overflow-y-auto">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
              <Link to="/" className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors flex items-center gap-1 w-full"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 pb-2 grid grid-cols-1 gap-1">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => { setMobileMenuOpen(false); setMobileServicesOpen(false); }}
                        className="text-slate-600 hover:text-brand text-sm transition-colors py-1"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <button
                  onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                  className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors flex items-center gap-1 w-full"
                >
                  Areas We Serve
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAreasOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileAreasOpen && (
                  <div className="pl-4 pb-2 space-y-3">
                    {serviceAreasGrouped.map((area) => (
                      <div key={area.region}>
                        <h4 className="font-heading font-semibold text-slate-800 text-xs uppercase tracking-wider mb-1">{area.region}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          {area.cities.map((city) => (
                            <Link
                              key={city}
                              to={`/${getSlugForCity(city)}`}
                              onClick={() => { setMobileMenuOpen(false); setMobileAreasOpen(false); }}
                              className="text-slate-600 hover:text-brand text-sm transition-colors py-0.5"
                            >
                              {city}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link
                      to="/service-areas"
                      onClick={() => { setMobileMenuOpen(false); setMobileAreasOpen(false); }}
                      className="text-brand hover:text-brand-dark font-medium text-sm transition-colors block pt-2 border-t border-slate-200"
                    >
                      View All Service Areas
                    </Link>
                  </div>
                )}
              </div>
              <a href={getNavHref('#about')} className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <a href={getNavHref('#gallery')} className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Gallery
              </a>
              <a href={getNavHref('#contact')} className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </a>
              <a href={getNavHref('#contact')} className="font-heading bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-bold transition-colors text-center mt-2">
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
