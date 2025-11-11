import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Michael S.',
    location: 'Waterford Township',
    rating: 5,
    text: 'Weinmann Inc. did an outstanding job on our home. The crew was professional, the work was completed on time, and our house looks amazing. The vinyl siding they installed has held up beautifully through two winters now.',
    project: 'Vinyl Siding Installation',
  },
  {
    name: 'Jennifer R.',
    location: 'White Lake',
    rating: 5,
    text: 'After storm damage to our home, Weinmann Inc. worked directly with our insurance company and made the whole process stress-free. They had our home looking better than ever in just two weeks. Highly recommend!',
    project: 'Storm Damage Repair',
  },
  {
    name: 'David L.',
    location: 'Clarkston',
    rating: 5,
    text: 'We wanted to upgrade to fiber cement siding and Weinmann provided excellent guidance on material selection. The installation was flawless and our energy bills have noticeably decreased. Worth every penny.',
    project: 'Fiber Cement Siding',
  },
  {
    name: 'Susan M.',
    location: 'Bloomfield',
    rating: 5,
    text: 'From the initial estimate to final cleanup, everything was handled professionally. They protected our landscaping, kept the work area clean, and completed the project exactly on schedule. Our home is now the envy of the neighborhood!',
    project: 'Complete Exterior Renovation',
  },
  {
    name: 'Robert K.',
    location: 'Auburn Hills',
    rating: 5,
    text: 'I got three estimates and Weinmann was the most detailed and transparent. No hidden fees, no surprises. The quality of their work speaks for itself. I\'ve already recommended them to two friends.',
    project: 'Siding & Window Installation',
  },
  {
    name: 'Patricia H.',
    location: 'Waterford Township',
    rating: 5,
    text: 'As a longtime Waterford resident, I appreciate supporting local businesses. Weinmann Inc. proved why they\'ve been trusted in this community for so long. Excellent workmanship and fair pricing.',
    project: 'Wood Siding Restoration',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what homeowners throughout Oakland County
            have to say about their experience with Weinmann Inc.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="w-10 h-10 text-blue-900 opacity-20" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              <div className="border-t pt-4">
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.location}</div>
                <div className="text-sm text-blue-900 font-medium mt-1">
                  {testimonial.project}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-2xl p-8 sm:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Join Our Satisfied Customers</h3>
            <p className="text-xl text-blue-100 mb-8">
              Experience the Weinmann Inc. difference. Quality workmanship, honest pricing,
              and exceptional customer service have made us Oakland County's trusted choice
              for siding and home improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:2486731913"
                className="inline-flex items-center justify-center bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition shadow-lg text-lg font-semibold"
              >
                Call (248) 673-1913
              </a>
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition shadow-lg text-lg font-semibold"
              >
                Request Free Estimate
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
