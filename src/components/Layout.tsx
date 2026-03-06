import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Facebook, MapPin } from 'lucide-react';
import { businessInfo } from '../data/business';

const TOP_BAR_HEIGHT = 36;

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/#services' },
  { name: 'About', href: '/#about' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'Contact', href: '/#contact' },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      if (location.pathname === '/') {
        const element = document.querySelector(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-50">
        <div className="bg-black text-white py-2" style={{ height: TOP_BAR_HEIGHT }}>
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
              <a
                href="https://www.facebook.com/atlantisconcrete/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-light transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://trustedpros.ca/company/atlantis-concrete"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-light transition-colors text-xs font-medium"
              >
                TrustedPros
              </a>
            </div>
          </div>
        </div>

        <header className="bg-white shadow-md h-[72px] lg:h-[96px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-1 lg:py-2 h-[72px] lg:h-[96px]">
              <Link to="/" className="flex items-center">
                <img
                  src="https://i.imgur.com/fvir64W.png"
                  alt="Atlantis Concrete"
                  className="w-auto header-logo"
                />
              </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="font-heading text-slate-600 hover:text-brand font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/#contact"
                className="font-heading bg-brand hover:bg-brand-dark text-white px-6 py-2.5 rounded-lg font-bold transition-colors"
              >
                Contact Us
              </Link>
            </div>

            <button
              className="lg:hidden p-2 text-slate-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="font-heading text-slate-600 hover:text-brand font-medium py-2 transition-colors"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="font-heading bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-bold transition-colors text-center mt-2"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        )}
        </header>
      </div>

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Atlantis Concrete</h4>
            <p className="text-slate-400 mb-6">
              Professional concrete services for residential and commercial projects
              throughout Metro Vancouver and the Lower Mainland.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/atlantisconcrete/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-brand rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Concrete Driveways
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Foundations
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Concrete Repairs
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Retaining Walls
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Sidewalks
                </a>
              </li>
              <li>
                <a href="/#services" className="text-slate-400 hover:text-brand-light transition-colors">
                  Concrete Leveling
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:604-786-0884"
                  className="flex items-center gap-3 text-slate-400 hover:text-brand-light transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  604-786-0884
                </a>
              </li>
              <li>
                <a
                  href="mailto:office@atlantisconcrete.ca"
                  className="flex items-center gap-3 text-slate-400 hover:text-brand-light transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  office@atlantisconcrete.ca
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <Link
                to="/#contact"
                className="font-heading inline-block bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              {currentYear} Atlantis Concrete. All rights reserved.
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
