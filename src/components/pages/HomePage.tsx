import Hero from '../Hero';
import Services from '../Services';
import ServiceAreas from '../ServiceAreas';
import About from '../About';
import Gallery from '../Gallery';
import Contact from '../Contact';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';

export default function HomePage() {
  return (
    <>
      <LocalBusinessSchema />
      <Hero />
      <Services />
      <ServiceAreas />
      <About />
      <Gallery />
      <Contact />
    </>
  );
}
