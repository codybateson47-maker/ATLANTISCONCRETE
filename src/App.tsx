import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './components/pages/HomePage';
import CityPage from './components/pages/CityPage';
import LocationServicePage from './components/pages/LocationServicePage';
import ServiceAreasPage from './components/pages/ServiceAreasPage';
import ServicePage from './components/pages/ServicePage';
import { locations } from './data/locations';
import { services } from './data/services';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="service-areas" element={<ServiceAreasPage />} />

          {services.map((service) => (
            <Route
              key={service.slug}
              path={`services/${service.slug}`}
              element={<ServicePage service={service} />}
            />
          ))}

          {locations.map((location) => (
            <Route key={location.slug} path={location.slug}>
              <Route index element={<CityPage location={location} />} />
              {services.map((service) => (
                <Route
                  key={service.slug}
                  path={service.slug}
                  element={<LocationServicePage location={location} service={service} />}
                />
              ))}
            </Route>
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
