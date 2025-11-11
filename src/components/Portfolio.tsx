import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'Victorian Home Transformation',
    location: 'Waterford Township',
    material: 'Fiber Cement Siding',
    description: 'Complete exterior renovation with fiber cement siding in custom colors.',
  },
  {
    id: 2,
    title: 'Ranch Style Vinyl Upgrade',
    location: 'White Lake',
    material: 'Premium Vinyl Siding',
    description: 'Modern vinyl siding installation with enhanced insulation.',
  },
  {
    id: 3,
    title: 'Colonial Cedar Siding',
    location: 'Clarkston',
    material: 'Cedar Wood Siding',
    description: 'Classic cedar siding restoration with custom stain finish.',
  },
  {
    id: 4,
    title: 'Contemporary Home Makeover',
    location: 'Bloomfield',
    material: 'Mixed Materials',
    description: 'Combination of fiber cement and stone accents for modern appeal.',
  },
  {
    id: 5,
    title: 'Historic Home Preservation',
    location: 'Waterford Township',
    material: 'Wood Siding',
    description: 'Careful restoration maintaining historic character with modern protection.',
  },
  {
    id: 6,
    title: 'Storm Damage Recovery',
    location: 'Auburn Hills',
    material: 'Vinyl Siding',
    description: 'Complete siding replacement after severe storm damage.',
  },
  {
    id: 7,
    title: 'Lakefront Property Update',
    location: 'White Lake',
    material: 'Fiber Cement',
    description: 'Weather-resistant siding for lakefront exposure.',
  },
  {
    id: 8,
    title: 'Energy-Efficient Upgrade',
    location: 'Waterford Township',
    material: 'Insulated Vinyl',
    description: 'Premium insulated siding reducing energy costs by 30%.',
  },
];

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Work Speaks for Itself
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of completed projects throughout Oakland County.
            Each home tells a story of quality craftsmanship and satisfied homeowners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-64 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center overflow-hidden">
                <div className="text-gray-500 text-center p-8">
                  <div className="text-6xl mb-2">🏠</div>
                  <div className="text-sm font-medium">Before & After</div>
                </div>

                {hoveredId === project.id && (
                  <div className="absolute inset-0 bg-blue-900/90 flex items-center justify-center transition-all duration-300">
                    <div className="text-white text-center p-6">
                      <div className="text-4xl mb-2">✓</div>
                      <div className="font-semibold">View Transformation</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="text-sm text-blue-900 font-semibold mb-1">{project.location}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <div className="text-sm text-gray-600 mb-3">
                  <span className="font-medium">Material:</span> {project.material}
                </div>
                <p className="text-gray-600 text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-lg">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Your Home Could Be Next
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Join hundreds of satisfied homeowners in Waterford and surrounding communities
              who have transformed their homes with Weinmann Inc.
            </p>
            <a
              href="tel:2486731913"
              className="inline-flex items-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition shadow-lg text-lg font-semibold"
            >
              <span>Start Your Transformation</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
