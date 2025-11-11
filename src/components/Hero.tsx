import { Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToMaterials = () => {
    const element = document.getElementById('materials');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white pt-32 pb-20">
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-block bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Licensed & Insured • Factory Certified Installer
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Protecting Your Home with Quality Siding
          </h2>

          <p className="text-xl sm:text-2xl mb-8 text-blue-100">
            Expert siding installation and home improvement services in Waterford, MI.
            Enhance your home's beauty, protection, and energy efficiency.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={scrollToContact}
              className="flex items-center justify-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition shadow-lg text-lg font-semibold"
            >
              <span>Get Your Free Estimate</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={scrollToMaterials}
              className="flex items-center justify-center space-x-2 bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition shadow-lg text-lg font-semibold"
            >
              <span>View Siding Options</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a
              href="tel:2486731913"
              className="flex items-center space-x-3 text-white hover:text-blue-200 transition"
            >
              <Phone className="w-6 h-6" />
              <div>
                <div className="text-sm text-blue-200">Call Now For Free Consultation</div>
                <div className="text-xl font-bold">(248) 673-1913</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
