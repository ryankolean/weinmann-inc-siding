import { Users, Award, Home, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Your Trusted Local Siding Experts Since 1998
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              At Weinmann Inc., we're more than just a siding contractor. We're your neighbors,
              committed to protecting homes throughout Waterford Township and Oakland County with
              quality craftsmanship and honest service.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              With over 25 years of experience, we've weathered Michigan's toughest conditions
              and know exactly what it takes to protect your home. We treat every project like
              it's our own home, ensuring meticulous attention to detail and superior results.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              As a family-owned business, we understand the importance of trust, transparency,
              and delivering on our promises. That's why hundreds of homeowners throughout the
              area have chosen us for their siding and home improvement needs.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Licensed & Insured</div>
                  <div className="text-gray-600 text-sm">Fully certified and bonded</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Expert Team</div>
                  <div className="text-gray-600 text-sm">Certified installers</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Home className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Local Company</div>
                  <div className="text-gray-600 text-sm">Serving Oakland County</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Heart className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Customer First</div>
                  <div className="text-gray-600 text-sm">Your satisfaction guaranteed</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to You</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Transparent Pricing:</strong> Detailed estimates with no hidden fees
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Quality Materials:</strong> Premium products from trusted manufacturers
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Expert Installation:</strong> Factory-certified professional installers
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Timely Completion:</strong> Projects completed on schedule
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Clean Worksite:</strong> Thorough cleanup after every project
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">
                    <strong>Warranty Backed:</strong> Comprehensive warranties for peace of mind
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-900 text-white rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">Manufacturer Partnerships</h3>
              <p className="text-blue-100 mb-4">
                We partner with industry-leading manufacturers to bring you the best products:
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">CertainTeed</div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">James Hardie</div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">Mastic</div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">LP SmartSide</div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">Norandex</div>
                <div className="bg-white/10 backdrop-blur px-4 py-2 rounded">Alside</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
