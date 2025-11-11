import { DollarSign, Shield, CreditCard, CheckCircle } from 'lucide-react';

export default function Financing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Financing & Warranties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Protecting your home should be affordable. We offer flexible financing options
            and comprehensive warranties to give you peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <CreditCard className="w-10 h-10" />
              <h3 className="text-3xl font-bold">Flexible Payment Plans</h3>
            </div>

            <p className="text-blue-100 text-lg mb-6">
              Don't let budget concerns prevent you from protecting your home. We offer a variety
              of financing options to make your siding project affordable.
            </p>

            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <DollarSign className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Competitive Rates</div>
                    <div className="text-blue-100 text-sm">
                      Low interest rates available for qualified applicants
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Quick Approval</div>
                    <div className="text-blue-100 text-sm">
                      Fast and easy application process with quick decisions
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <CreditCard className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Flexible Terms</div>
                    <div className="text-blue-100 text-sm">
                      Choose payment plans that fit your budget and timeline
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">No Hidden Fees</div>
                    <div className="text-blue-100 text-sm">
                      Transparent terms with no surprises or hidden charges
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-sm text-blue-100">
                Call us today to discuss financing options for your project. We'll help you find
                a payment plan that works for your situation.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-10 h-10 text-blue-900" />
              <h3 className="text-3xl font-bold text-gray-900">Comprehensive Warranties</h3>
            </div>

            <p className="text-gray-600 text-lg mb-6">
              Your investment is protected with industry-leading warranties from both the
              manufacturer and Weinmann Inc.
            </p>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h4 className="font-bold text-gray-900 mb-3 text-xl">Material Warranties</h4>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Lifetime Warranties</strong> available on select vinyl and fiber cement siding
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Fade Protection</strong> guarantees to maintain color integrity
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Manufacturer Backing</strong> from trusted industry leaders
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h4 className="font-bold text-gray-900 mb-3 text-xl">Workmanship Warranty</h4>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Installation Guarantee</strong> on all our work
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Quality Assurance</strong> with factory-certified installers
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">
                      <strong>Peace of Mind</strong> knowing your investment is protected
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-900 text-white rounded-lg p-6">
                <h4 className="font-bold mb-2 text-lg">Transferable Warranties</h4>
                <p className="text-blue-100 text-sm">
                  Many of our warranties are transferable to future homeowners, adding value
                  to your property and providing protection for years to come.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Questions About Financing or Warranties?</h3>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            Our team is here to explain all your options and help you make the best decision
            for your home and budget.
          </p>
          <a
            href="tel:2486731913"
            className="inline-flex items-center justify-center bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition shadow-lg font-bold"
          >
            Call (248) 673-1913 Today
          </a>
        </div>
      </div>
    </section>
  );
}
