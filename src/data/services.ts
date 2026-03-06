export interface Service {
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  icon: string;
}

export const services: Service[] = [
  {
    name: 'Concrete Driveway Building',
    slug: 'concrete-driveway-building',
    shortDescription: 'Custom concrete driveways built to last',
    longDescription: 'Our expert team designs and installs beautiful, durable concrete driveways that enhance your property\'s curb appeal and value. We offer stamped, exposed aggregate, and colored concrete options.',
    benefits: ['Increased property value', 'Low maintenance', 'Custom designs available', '15+ year durability'],
    icon: 'Car'
  },
  {
    name: 'Concrete Footings',
    slug: 'concrete-footings',
    shortDescription: 'Solid foundations for any structure',
    longDescription: 'Professional concrete footing installation for decks, additions, garages, and more. Our footings meet or exceed local building codes and provide stable support for years to come.',
    benefits: ['Code-compliant installation', 'Proper load distribution', 'Prevents settling', 'Professional engineering'],
    icon: 'Layers'
  },
  {
    name: 'Concrete Leveling',
    slug: 'concrete-leveling',
    shortDescription: 'Fix uneven and sunken concrete surfaces',
    longDescription: 'Restore your uneven, sunken, or tilted concrete with our professional leveling services. We use advanced techniques to lift and level driveways, patios, sidewalks, and garage floors.',
    benefits: ['Cost-effective repair', 'Quick turnaround', 'Prevents trip hazards', 'Extends concrete life'],
    icon: 'Ruler'
  },
  {
    name: 'Concrete Parking Lot Building',
    slug: 'concrete-parking-lot-building',
    shortDescription: 'Commercial parking lot construction',
    longDescription: 'Build a durable, professional parking lot for your business. Our commercial-grade concrete parking lots are designed to handle heavy traffic and withstand the elements for decades.',
    benefits: ['Heavy-duty construction', 'Proper drainage systems', 'ADA compliant', 'Long-term durability'],
    icon: 'ParkingCircle'
  },
  {
    name: 'Concrete Repairs',
    slug: 'concrete-repairs',
    shortDescription: 'Expert repair for damaged concrete',
    longDescription: 'From crack filling to full surface restoration, we repair all types of concrete damage. Our repair solutions restore structural integrity and appearance to your existing concrete.',
    benefits: ['Extends concrete lifespan', 'Prevents further damage', 'Cost-effective solution', 'Matches existing concrete'],
    icon: 'Wrench'
  },
  {
    name: 'Concrete Sidewalk Building',
    slug: 'concrete-sidewalk-building',
    shortDescription: 'Safe and attractive walkways',
    longDescription: 'Create safe, accessible, and attractive sidewalks for residential or commercial properties. We ensure proper grading, drainage, and ADA compliance for all sidewalk installations.',
    benefits: ['ADA compliant', 'Slip-resistant finishes', 'Proper drainage', 'Custom widths available'],
    icon: 'Footprints'
  },
  {
    name: 'Demolition',
    slug: 'demolition',
    shortDescription: 'Safe and efficient concrete removal',
    longDescription: 'Professional concrete demolition and removal services. We safely remove old driveways, patios, foundations, and other concrete structures with minimal disruption to your property.',
    benefits: ['Clean site preparation', 'Proper disposal', 'Efficient removal', 'Site ready for new work'],
    icon: 'Hammer'
  },
  {
    name: 'Driveway Installation',
    slug: 'driveway-installation',
    shortDescription: 'Complete driveway solutions',
    longDescription: 'Full-service driveway installation from design to completion. We handle everything including excavation, grading, forming, pouring, and finishing for a perfect result.',
    benefits: ['Turnkey service', 'Expert craftsmanship', 'Design consultation', 'Quality materials'],
    icon: 'Route'
  },
  {
    name: 'Driveway Repairs',
    slug: 'driveway-repairs',
    shortDescription: 'Restore your driveway to new condition',
    longDescription: 'Fix cracks, chips, and surface damage to extend your driveway\'s life. Our repair services restore both function and appearance to damaged concrete driveways.',
    benefits: ['Prevents water damage', 'Improves appearance', 'Cost-effective', 'Quick completion'],
    icon: 'Construction'
  },
  {
    name: 'Flooring',
    slug: 'flooring',
    shortDescription: 'Interior concrete flooring solutions',
    longDescription: 'Transform interior spaces with polished, stained, or decorative concrete flooring. Perfect for basements, garages, commercial spaces, and industrial applications.',
    benefits: ['Durable surface', 'Easy maintenance', 'Modern aesthetic', 'Multiple finish options'],
    icon: 'Grid3x3'
  },
  {
    name: 'Foundation Drainage',
    slug: 'foundation-drainage',
    shortDescription: 'Protect your foundation from water damage',
    longDescription: 'Proper foundation drainage is essential for protecting your home. We install French drains, weeping tile systems, and other drainage solutions to keep your foundation dry.',
    benefits: ['Prevents water damage', 'Protects foundation integrity', 'Reduces basement moisture', 'Long-term protection'],
    icon: 'Droplets'
  },
  {
    name: 'Foundation Installation',
    slug: 'foundation-installation',
    shortDescription: 'New home and building foundations',
    longDescription: 'Expert foundation installation for new construction projects. We work with builders and homeowners to deliver solid, code-compliant foundations that last a lifetime.',
    benefits: ['Engineering expertise', 'Code compliant', 'Proper reinforcement', 'Weather-resistant'],
    icon: 'Building2'
  },
  {
    name: 'Foundation Raising',
    slug: 'foundation-raising',
    shortDescription: 'Lift and stabilize settling foundations',
    longDescription: 'Address foundation settling and structural issues with professional foundation raising. We use modern techniques to lift and stabilize foundations without major excavation.',
    benefits: ['Minimal disruption', 'Restores structural integrity', 'Prevents further settling', 'Cost-effective solution'],
    icon: 'ArrowUp'
  },
  {
    name: 'Foundations',
    slug: 'foundations',
    shortDescription: 'Complete foundation services',
    longDescription: 'Comprehensive foundation services including new construction, repairs, waterproofing, and upgrades. Trust our experienced team for all your foundation needs.',
    benefits: ['Full-service solutions', 'Expert assessment', 'Quality workmanship', 'Warranty backed'],
    icon: 'Home'
  },
  {
    name: 'General Paving',
    slug: 'general-paving',
    shortDescription: 'Professional paving for any project',
    longDescription: 'From small residential projects to large commercial applications, our paving services deliver smooth, durable surfaces that stand up to heavy use and weather.',
    benefits: ['Versatile applications', 'Professional finish', 'Durable results', 'Competitive pricing'],
    icon: 'LayoutGrid'
  },
  {
    name: 'General Repairs & Maintenance',
    slug: 'general-repairs-maintenance',
    shortDescription: 'Keep your concrete in top condition',
    longDescription: 'Regular maintenance and timely repairs extend the life of your concrete surfaces. We offer comprehensive maintenance programs and repair services for all concrete types.',
    benefits: ['Preventive care', 'Extends lifespan', 'Cost savings', 'Professional assessment'],
    icon: 'Settings'
  },
  {
    name: 'Retaining Walls',
    slug: 'retaining-walls',
    shortDescription: 'Functional and decorative retaining walls',
    longDescription: 'Build strong, attractive retaining walls that manage slope and drainage while enhancing your landscape. We design and construct walls for both function and aesthetics.',
    benefits: ['Erosion control', 'Landscape enhancement', 'Property protection', 'Custom designs'],
    icon: 'Blocks'
  },
  {
    name: 'Slab Foundation Building',
    slug: 'slab-foundation-building',
    shortDescription: 'Concrete slab foundations for any structure',
    longDescription: 'Professional slab foundation construction for homes, garages, sheds, and commercial buildings. We ensure proper preparation, reinforcement, and finishing for lasting results.',
    benefits: ['Cost-effective option', 'Quick installation', 'Proper reinforcement', 'Level surface'],
    icon: 'Square'
  },
];

export const primaryService = {
  name: 'Concrete Contractor',
  slug: 'concrete-contractor',
  description: 'Full-service concrete contractor providing expert residential and commercial concrete solutions.',
};
