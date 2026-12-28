import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { Star, Quote, CheckCircle2, MessageSquareHeart, ChevronLeft, ChevronRight } from 'lucide-react';

const fallbackReviews = [
  {
    id: 1,
    name: 'David MacLeod',
    role: 'Homeowner',
    location: 'Vernon, BC',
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
    location: 'Kelowna, BC',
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
    location: 'Salmon Arm, BC',
    rating: 5,
    title: 'Dependable Rolling Steel Commercial Repair',
    comment:
      'Our warehouse rolling steel door came off track during deliveries. Peakdoors arrived with heavy rigging, safely secured the bay, and replaced the worn cables with zero downtime for our distribution trucks. They are our go-to overhead door team.',
    date: 'March 2026',
  },
];

const TestimonialsSection = () => {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [currentIndex, setCurrentIndex] = useState(0);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

  useEffect(() => {
    let active = true;

    const fetchReviews = async () => {
      try {
        const response = await fetch(`${apiUrl}/reviews`);
        if (!response.ok) return;
        const data = await response.json();
        if (active && data.success && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      } catch (error) {
        console.warn('Could not load home page reviews:', error.message);
      }
    };

    fetchReviews();

    const socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    socket.on('newReview', (incomingReview) => {
      setReviews((previous) => {
        if (previous.some((review) => review._id === incomingReview._id)) return previous;
        return [incomingReview, ...previous];
      });
    });

    socket.on('reviewUpdated', (updatedReview) => {
      setReviews((previous) =>
        previous.map((review) => (review._id === updatedReview._id ? updatedReview : review))
      );
    });

    socket.on('reviewDeleted', ({ reviewId }) => {
      setReviews((previous) => previous.filter((review) => review._id !== reviewId));
    });

    return () => {
      active = false;
      socket.disconnect();
    };
  }, [apiUrl, socketUrl]);

  useEffect(() => {
    if (reviews.length < 2) return undefined;

    const interval = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % reviews.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [reviews.length]);

  useEffect(() => {
    setCurrentIndex((previous) => (reviews.length ? previous % reviews.length : 0));
  }, [reviews.length]);

  const visibleReviews = reviews.length > 0
    ? [0, 1, 2]
        .map((offset) => reviews[(currentIndex + offset) % reviews.length])
        .filter((review, index, collection) =>
          collection.findIndex((item) => (item._id || item.id) === (review._id || review.id)) === index
        )
    : [];

  const movePrevious = () => {
    setCurrentIndex((previous) => (previous - 1 + reviews.length) % reviews.length);
  };

  const moveNext = () => {
    setCurrentIndex((previous) => (previous + 1) % reviews.length);
  };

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
        {visibleReviews.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
            <p className="text-slate-500 text-sm font-medium">
              No customer reviews published yet.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 transition-opacity duration-500">
          {visibleReviews.map((review, index) => (
            <div
              key={`${review._id || review.id}-${currentIndex}-${index}`}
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
                  <h4 className="text-sm font-bold text-slate-900">
                    {review.userId?.name || review.name || 'Verified Customer'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {review.role || 'Customer'} • {review.location || 'British Columbia'}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {reviews.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={movePrevious}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600 shadow-sm flex items-center justify-center"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" aria-label="Review slides">
              {reviews.map((review, index) => (
                <button
                  key={review._id || review.id || index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-8 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Show review ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={moveNext}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600 shadow-sm flex items-center justify-center"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
