import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Weinmann Inc.</h3>
            <p className="text-gray-400 mb-4">
              Your trusted siding and home improvement experts serving Waterford Township and
              Oakland County since 1998.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-gray-800 p-2 rounded hover:bg-gray-700 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded hover:bg-gray-700 transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-white transition">Vinyl Siding</a></li>
              <li><a href="#services" className="hover:text-white transition">Fiber Cement Siding</a></li>
              <li><a href="#services" className="hover:text-white transition">Wood Siding</a></li>
              <li><a href="#services" className="hover:text-white transition">Storm Damage Repair</a></li>
              <li><a href="#services" className="hover:text-white transition">Windows & Doors</a></li>
              <li><a href="#services" className="hover:text-white transition">Gutter Installation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={scrollToTop} className="hover:text-white transition">About Us</button></li>
              <li><a href="#portfolio" className="hover:text-white transition">Our Work</a></li>
              <li><a href="#contact" className="hover:text-white transition">Free Estimate</a></li>
              <li><a href="#" className="hover:text-white transition">Financing</a></li>
              <li><a href="#" className="hover:text-white transition">Warranties</a></li>
              <li><a href="#" className="hover:text-white transition">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-2">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a href="tel:2486731913" className="hover:text-white transition">
                  (248) 673-1913
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>info@weinmanninc.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  3602 Breaker<br />
                  Waterford Township, MI 48329
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Weinmann Inc. All rights reserved.
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <span>Licensed & Insured</span>
              <span>•</span>
              <span>Factory Certified</span>
              <span>•</span>
              <span>BBB Accredited</span>
            </div>
          </div>

          <div className="mt-6 text-center text-gray-500 text-sm">
            <p className="mb-2">
              Serving: Waterford Township, White Lake, Clarkston, Bloomfield, Auburn Hills,
              West Bloomfield, Commerce Township, Pontiac, Lake Orion, Rochester, Troy, Birmingham,
              and surrounding Oakland County communities.
            </p>
            <p>
              Licensed Michigan Contractor • Fully Insured • CertainTeed ShingleMaster™ •
              James Hardie Elite Preferred Contractor
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
