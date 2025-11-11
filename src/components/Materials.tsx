import { Shield, Droplet, Flame, DollarSign, Leaf, PaintBucket } from 'lucide-react';

const materials = [
  {
    name: 'Vinyl Siding',
    description: 'The most popular choice for homeowners seeking durability and low maintenance.',
    icon: Droplet,
    benefits: [
      'Low maintenance - never needs painting',
      'Affordable and cost-effective',
      'Wide variety of colors and styles',
      'Resistant to moisture and insects',
      'Energy efficient options available',
    ],
    colors: ['White', 'Beige', 'Gray', 'Blue', 'Green', 'Red'],
  },
  {
    name: 'Fiber Cement Siding',
    description: 'Premium siding offering exceptional durability and a high-end appearance.',
    icon: Flame,
    benefits: [
      'Extremely durable and long-lasting',
      'Fire-resistant and non-combustible',
      'Resists rot, pests, and weather damage',
      'Can mimic wood, stucco, or masonry',
      'Increases home value',
    ],
    colors: ['Custom Colors Available'],
  },
  {
    name: 'Wood Siding',
    description: 'Classic natural beauty with timeless appeal and authentic character.',
    icon: Leaf,
    benefits: [
      'Natural, authentic appearance',
      'Excellent insulation properties',
      'Environmentally friendly option',
      'Can be painted or stained',
      'Distinctive character and charm',
    ],
    colors: ['Natural', 'Cedar', 'Pine', 'Custom Stains'],
  },
  {
    name: 'Engineered Wood Siding',
    description: 'Cost-effective alternative combining wood aesthetics with enhanced durability.',
    icon: Shield,
    benefits: [
      'Wood appearance at lower cost',
      'Enhanced moisture resistance',
      'Easier installation',
      'Consistent quality and appearance',
      'Lower maintenance than natural wood',
    ],
    colors: ['Various Wood Tones'],
  },
];

export default function Materials() {
  return (
    <section id="materials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Premium Siding Materials
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our selection of high-quality siding materials, each offering unique
            benefits to protect and beautify your home.
          </p>
        </div>

        <div className="space-y-8">
          {materials.map((material, index) => {
            const Icon = material.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="bg-blue-900 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{material.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{material.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {material.colors.map((color, idx) => (
                        <span
                          key={idx}
                          className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-blue-900" />
                      Key Benefits
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {material.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <PaintBucket className="w-10 h-10" />
                <h3 className="text-3xl font-bold">Not Sure Which Material is Right?</h3>
              </div>
              <p className="text-blue-100 text-lg mb-6">
                Our experts will help you choose the perfect siding material for your home,
                budget, and style preferences. We'll explain the pros and cons of each option
                during your free consultation.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4 flex items-start space-x-3">
                <DollarSign className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Flexible Payment Plans</div>
                  <div className="text-blue-100 text-sm">Financing options available to fit your budget</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4 flex items-start space-x-3">
                <Shield className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Manufacturer Warranties</div>
                  <div className="text-blue-100 text-sm">Lifetime warranties available on select materials</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
