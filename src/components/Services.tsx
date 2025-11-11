import { Home, Drill, DoorOpen, Droplets, Shield, Wrench, CloudRain, FileText } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Siding Installation & Replacement',
    description: 'Professional installation of vinyl, fiber cement, wood, and metal siding with expert craftsmanship.',
  },
  {
    icon: Drill,
    title: 'Trim & Fascia',
    description: 'Quality trim work and fascia installation to complete your home\'s exterior with precision.',
  },
  {
    icon: Home,
    title: 'Soffit & Ventilation',
    description: 'Proper soffit installation and ventilation systems to protect your home and improve airflow.',
  },
  {
    icon: DoorOpen,
    title: 'Window & Door Installation',
    description: 'Energy-efficient window and door replacement to enhance comfort and reduce utility costs.',
  },
  {
    icon: Droplets,
    title: 'Gutter Installation',
    description: 'Complete gutter systems to protect your home\'s foundation from water damage.',
  },
  {
    icon: CloudRain,
    title: 'Storm Damage Repair',
    description: 'Fast, reliable storm damage assessment and repair services to restore your home.',
  },
  {
    icon: FileText,
    title: 'Insurance Claim Assistance',
    description: 'We work directly with your insurance company to simplify the claims process.',
  },
  {
    icon: Wrench,
    title: 'Custom Home Improvements',
    description: 'Comprehensive home improvement solutions tailored to your specific needs.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Home Improvement Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From siding installation to storm damage repair, we provide comprehensive services
            to protect and enhance your home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition group"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-900 transition">
                  <Icon className="w-7 h-7 text-blue-900 group-hover:text-white transition" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-blue-900 text-white rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">No-Obligation Free Home Inspection</h3>
              <p className="text-blue-100 text-lg mb-6">
                Get a comprehensive evaluation of your home's exterior and a detailed estimate
                for your project. No pressure, just honest advice from experienced professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:2486731913"
                  className="inline-flex items-center justify-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-semibold"
                >
                  <Shield className="w-5 h-5" />
                  <span>Schedule Free Inspection</span>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">25+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">1000+</div>
                <div className="text-blue-200">Homes Protected</div>
              </div>
              <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">100%</div>
                <div className="text-blue-200">Satisfaction</div>
              </div>
              <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">A+</div>
                <div className="text-blue-200">BBB Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
