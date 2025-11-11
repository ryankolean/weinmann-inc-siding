import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What types of siding do you install?',
    answer: 'We install all major types of siding including vinyl, fiber cement (James Hardie), wood, engineered wood, and metal siding. Each material has unique benefits, and we\'ll help you choose the best option for your home, budget, and aesthetic preferences.',
  },
  {
    question: 'How long does a typical siding installation take?',
    answer: 'Most residential siding projects take 5-10 days to complete, depending on the size of your home and complexity of the project. We\'ll provide a detailed timeline during your estimate and keep you informed throughout the process.',
  },
  {
    question: 'Do you offer warranties on your work?',
    answer: 'Yes! We provide a comprehensive workmanship warranty on all installations, and our siding materials come with manufacturer warranties ranging from 25 years to lifetime, depending on the product chosen. We\'ll explain all warranty details before you commit.',
  },
  {
    question: 'Do you work with insurance for storm damage?',
    answer: 'Absolutely. We have extensive experience working with insurance companies for storm damage claims. We can help document damage, work directly with your adjuster, and ensure the repair or replacement is completed to the highest standards.',
  },
  {
    question: 'How much does new siding cost?',
    answer: 'Siding costs vary based on material choice, home size, and project complexity. Vinyl siding typically ranges from $7,000-$15,000 for an average home, while fiber cement may be $12,000-$25,000. We provide detailed written estimates with transparent pricing and no hidden fees.',
  },
  {
    question: 'Will new siding improve my home\'s energy efficiency?',
    answer: 'Yes! Properly installed siding with quality insulation can significantly reduce energy costs by improving your home\'s thermal envelope. Many homeowners see 15-30% reductions in heating and cooling costs with insulated vinyl or fiber cement siding.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Yes, Weinmann Inc. is fully licensed, bonded, and insured in the state of Michigan. We carry comprehensive liability insurance and workers\' compensation coverage for your protection and peace of mind.',
  },
  {
    question: 'Do you offer financing options?',
    answer: 'Yes, we offer flexible financing options for qualified applicants. We work with multiple lenders to provide competitive rates and payment plans that fit your budget. Contact us to discuss financing options for your project.',
  },
  {
    question: 'How do I know if I need new siding?',
    answer: 'Signs you may need new siding include: visible cracks or warping, rotting or soft spots, increased energy bills, frequent need for repainting, mold or mildew growth, or siding that\'s more than 20 years old. We offer free inspections to assess your siding\'s condition.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We serve Waterford Township and throughout Oakland County, including White Lake, Clarkston, Bloomfield, Auburn Hills, Commerce Township, and surrounding communities. If you\'re in the area, give us a call to confirm service availability.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about siding installation, warranties, and our services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-blue-900 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-blue-900 flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-900 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
          <p className="text-blue-100 mb-6">
            Our team is here to help. Give us a call or request a free consultation and we'll
            answer all your questions about siding, materials, installation, and pricing.
          </p>
          <a
            href="tel:2486731913"
            className="inline-flex items-center justify-center bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition shadow-lg font-semibold"
          >
            Call (248) 673-1913
          </a>
        </div>
      </div>
    </section>
  );
}
