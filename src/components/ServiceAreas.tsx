import { MapPin, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { locations } from '../data/locations';

const serviceAreas = [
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

export default function ServiceAreas() {
  return (
    <section id="areas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Areas We Serve
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              From Vancouver to Maple Ridge, we provide professional concrete services
              throughout the Greater Vancouver area. Our team is ready to handle projects
              of any size in your community.
            </p>

            <div className="bg-slate-50 rounded-2xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-slate-800 mb-1">Fast Response Times</h3>
                  <p className="text-slate-600 text-sm">
                    Strategically located to serve all of Metro Vancouver with quick
                    estimates and prompt project starts.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/service-areas"
                className="font-heading inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                View All Service Areas
              </Link>
              <a
                href="#contact"
                className="font-heading inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                Check Availability
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {serviceAreas.map((area) => (
              <div
                key={area.region}
                className="rounded-xl p-5 border transition-all hover:shadow-md bg-slate-50 border-slate-200"
              >
                <h3 className="font-heading font-semibold mb-3 text-slate-800">
                  {area.region}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {area.cities.map((city) => (
                    <Link
                      key={city}
                      to={`/${getSlugForCity(city)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-white text-slate-700 border border-slate-200 hover:border-brand hover:text-brand transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                      {city}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
