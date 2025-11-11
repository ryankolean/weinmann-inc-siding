import { Award, Shield, Users, Clock, DollarSign, Wrench, CheckCircle, Star } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Expert Installation',
    description: 'Factory-certified installers with over 25 years of experience ensuring proper installation every time.',
  },
  {
    icon: Shield,
    title: 'Quality Materials',
    description: 'We partner with leading manufacturers to provide only the highest quality siding materials.',
  },
  {
    icon: CheckCircle,
    title: 'Manufacturer Warranties',
    description: 'Lifetime warranties available on select materials, plus our workmanship guarantee.',
  },
  {
    icon: DollarSign,
    title: 'Energy Efficiency',
    description: 'Reduce energy bills with properly installed, insulated siding that keeps your home comfortable.',
  },
  {
    icon: Clock,
    title: 'Storm Damage Specialists',
    description: 'Fast response for storm damage assessment and repair. We work with all insurance companies.',
  },
  {
    icon: Users,
    title: 'Family-Owned & Local',
    description: 'Serving Waterford and Oakland County for decades. Your neighbors trust us, and so can you.',
  },
  {
    icon: Star,
    title: 'Licensed & Insured',
    description: 'Fully licensed, bonded, and insured for your peace of mind and protection.',
  },
  {
    icon: Wrench,
    title: 'Complete Service',
    description: 'From initial consultation to final cleanup, we handle every detail of your project.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Weinmann Inc.?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            When you choose us for your siding project, you're choosing a partner committed
            to protecting your most valuable investment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-blue-900" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-3xl font-bold mb-4">Protect Your Home Today</h3>
              <p className="text-red-100 text-lg mb-6">
                Don't wait for small problems to become big expenses. Get a free inspection
                and estimate from Waterford's trusted siding experts. We'll provide honest
                advice and transparent pricing with no pressure.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Free Estimates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>No Obligation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Same-Day Response</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center lg:justify-end">
              <a
                href="tel:2486731913"
                className="inline-flex items-center justify-center bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition shadow-lg text-lg font-bold"
              >
                Call (248) 673-1913
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
