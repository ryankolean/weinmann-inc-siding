import { MapPin, CheckCircle } from 'lucide-react';

const serviceCities = [
  'Waterford Township',
  'White Lake',
  'Clarkston',
  'Bloomfield',
  'Auburn Hills',
  'West Bloomfield',
  'Commerce Township',
  'Pontiac',
  'Lake Orion',
  'Rochester',
  'Troy',
  'Birmingham',
];

export default function ServiceArea() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Proudly Serving Oakland County
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Based in Waterford Township, we provide expert siding services throughout Oakland County
            and surrounding communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-blue-900" />
                Communities We Serve
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {serviceCities.map((city, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{city}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-gray-600">
                Don't see your city listed? We serve many other communities throughout the area.
                Give us a call to confirm service in your location.
              </p>
            </div>

            <div className="mt-8 bg-blue-900 text-white rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">Our Location</h3>
              <div className="space-y-2 text-blue-100">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Weinmann Inc.</div>
                    <div>3602 Breaker</div>
                    <div>Waterford Township, MI 48329</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-lg h-96">
              <iframe
                title="Weinmann Inc. Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2941.5!2d-83.395!3d42.665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDM5JzU0LjAiTiA4M8KwMjMnNDIuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-blue-900">15</div>
                <div className="text-gray-600 text-sm">Mile Service Radius</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-blue-900">24hr</div>
                <div className="text-gray-600 text-sm">Emergency Response</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-blue-900">Local</div>
                <div className="text-gray-600 text-sm">Family Owned</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
