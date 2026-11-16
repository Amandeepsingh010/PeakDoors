import React from 'react';
import { Star, Quote, CheckCircle2, MessageSquareHeart } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'David MacLeod',
    role: 'Homeowner',
    location: 'Squamish, BC',
    rating: 5,
    title: 'Snapped Spring Fixed In Under 2 Hours!',
    comment:
      'Woke up on a snowy Monday morning and couldn’t get the car out due to a snapped torsion spring. Peakdoors responded immediately, arrived with the exact commercial-grade replacement springs, and had us running smoothly before noon. Flawless service and upfront pricing!',
    date: 'February 2026',
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Architectural Homeowner',
    location: 'Whistler, BC',
    rating: 5,
    title: 'Stunning Modern Glass Door Installation',
    comment:
      'We wanted a full-view black anodized aluminum garage door to complement our mountain modern home. The Peakdoors team provided expert guidance on thermal insulation and wind rating. The fit and finish are exceptional. Worth every penny!',
    date: 'January 2026',
  },
  {
    id: 3,
    name: 'Marcus Tremblay',
    role: 'Commercial Facility Manager',
    location: 'Sea-to-Sky Industrial Park, BC',
    rating: 5,
    title: 'Dependable Rolling Steel Commercial Repair',
    comment:
      'Our warehouse rolling steel door came off track during deliveries. Peakdoors arrived with heavy rigging, safely secured the bay, and replaced the worn cables with zero downtime for our distribution trucks. They are our go-to overhead door team.',
    date: 'March 2026',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquareHeart className="w-3.5 h-3.5 text-brand-600" />
            <span>Real Customer Experiences</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading tracking-tight">
            What Our Clients Say About Peakdoors
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Verified 5-star ratings from homeowners and commercial facility managers across British Columbia.
          </p>
        </div>

        {/* 3 Styled Customer Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative group"
            >
              {/* Subtle top quote decoration */}
              <div className="absolute top-6 right-6 text-slate-100 group-hover:text-brand-100 transition-colors pointer-events-none">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              <div>
                {/* 5-star rating */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-600">5.0</span>
                </div>

                {/* Review Title */}
                <h3 className="text-base font-bold text-slate-900 mb-2 font-heading">
                  "{review.title}"
                </h3>

                {/* Review Body */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{review.name}</h4>
                  <p className="text-xs text-slate-500">{review.role} • {review.location}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
