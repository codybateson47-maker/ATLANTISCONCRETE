import { Users, Target, Award, ThumbsUp } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every measurement, every pour, every finish is executed with meticulous attention to detail.',
  },
  {
    icon: Users,
    title: 'Communication',
    description: 'Clear, honest communication throughout your project keeps you informed and confident.',
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'We use premium materials and proven techniques to deliver concrete that lasts.',
  },
  {
    icon: ThumbsUp,
    title: 'Reliability',
    description: 'We show up on time, meet deadlines, and stand behind our work with confidence.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://i.imgur.com/v3o7FyE.png"
                alt="Atlantis Concrete team at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <span className="inline-block bg-brand/10 text-brand px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              About Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Building Strong Foundations Since Day One
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Atlantis Concrete has been serving the Lower Mainland and Metro Vancouver area
              with professional concrete services. Our experienced team brings expertise,
              reliability, and craftsmanship to every project we undertake.
            </p>
            <p className="text-slate-600">
              Whether it's a residential driveway or a commercial warehouse floor, we approach
              every job with the same dedication to quality. Our commitment to customer
              satisfaction has made us a trusted name in concrete contracting throughout
              the region.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
              Why Choose Atlantis Concrete
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our core values guide every project we take on, ensuring you receive
              the best possible service and results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-14 h-14 bg-brand/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-brand" />
                </div>
                <h3 className="font-heading font-semibold text-slate-800 mb-2">{value.title}</h3>
                <p className="text-sm text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
