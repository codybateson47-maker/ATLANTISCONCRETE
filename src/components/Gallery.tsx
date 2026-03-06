import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    image: 'https://i.imgur.com/wPPCLaG.png',
    title: 'Residential Driveway',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/84uuV7r.png',
    title: 'Patio Installation',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/5cE0kyB.png',
    title: 'Walkway Project',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/pTIljZ0.png',
    title: 'Concrete Finishing',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/81k6jyy.png',
    title: 'Foundation Work',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/WzWhMha.png',
    title: 'Stamped Concrete',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/pbDNCvb.png',
    title: 'Outdoor Living Space',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/2FH6ueX.png',
    title: 'Custom Hardscape',
    category: 'Residential',
  },
  {
    image: 'https://i.imgur.com/PFDsl82.png',
    title: 'Commercial Foundation',
    category: 'Commercial',
  },
  {
    image: 'https://i.imgur.com/DIy4LcL.png',
    title: 'Industrial Slab',
    category: 'Commercial',
  },
  {
    image: 'https://i.imgur.com/nkSusWn.png',
    title: 'Commercial Parking',
    category: 'Commercial',
  },
  {
    image: 'https://i.imgur.com/cvww6Ag.png',
    title: 'Commercial Project',
    category: 'Commercial',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredProjects.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredProjects.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Project Gallery
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Browse through our portfolio of completed residential and commercial concrete projects.
          </p>

          <div className="flex justify-center gap-2">
            {(['All', 'Residential', 'Commercial'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`font-heading px-5 py-2 rounded-lg font-medium transition-colors ${
                  filter === category
                    ? 'bg-black text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProjects.map((project, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 text-left">
                  <p className="font-heading text-white font-semibold">{project.title}</p>
                  <p className="text-brand-light text-sm">{project.category}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-brand-light transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 text-white hover:text-brand-light transition-colors"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="max-w-4xl max-h-[80vh]">
            <img
              src={filteredProjects[selectedImage].image}
              alt={filteredProjects[selectedImage].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <p className="font-heading text-white font-semibold text-lg">{filteredProjects[selectedImage].title}</p>
              <p className="text-brand-light">{filteredProjects[selectedImage].category}</p>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-4 text-white hover:text-brand-light transition-colors"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </section>
  );
}
