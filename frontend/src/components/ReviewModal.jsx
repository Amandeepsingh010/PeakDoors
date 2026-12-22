import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  MapPin,
  Tag,
  PenLine,
  LogIn,
  UserPlus,
  ShieldCheck,
} from 'lucide-react';

const serviceOptions = [
  'Broken Spring Replacement',
  'Garage Door Repair',
  'Cable Replacement',
  'Full View Glass Door Installation',
  'Carriage House Door Installation',
  'Modern & Contemporary Doors',
  'Traditional Garage Doors',
  'Commercial Sectional Overhead',
  'Rolling Steel & Fire-Rated Doors',
  '24/7 Emergency Repair',
  'Panel Replacement',
  'Opener & Motor Installation',
  'General Maintenance & Tune-Up',
];

const ratingLabels = {
  1: 'Poor — Needs improvement',
  2: 'Fair — Acceptable service',
  3: 'Good — Satisfied overall',
  4: 'Very Good — High quality work',
  5: 'Excellent — Exceptional service & highly recommended!',
};

const ReviewModal = ({ isOpen, onClose, onReviewSubmitted }) => {
  const { user, token, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rating: 5,
    title: '',
    comment: '',
    serviceType: 'Garage Door Repair',
    location: 'Vernon, BC',
  });

  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.rating || !formData.comment.trim()) {
      setError('Please provide both a star rating and written review comments.');
      return;
    }

    if (formData.comment.trim().length < 10) {
      setError('Review comment must be at least 10 characters long.');
      return;
    }

    setSubmitting(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: formData.rating,
          title: formData.title,
          comment: formData.comment,
          serviceType: formData.serviceType,
          location: formData.location,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit review.');
      }

      setSuccess(true);
      if (onReviewSubmitted && data.review) {
        onReviewSubmitted(data.review);
      }

      setTimeout(() => {
        setSuccess(false);
        onClose();
        setFormData({
          rating: 5,
          title: '',
          comment: '',
          serviceType: 'Garage Door Repair',
          location: 'Vernon, BC',
        });
      }, 1800);
    } catch (err) {
      setError(err.message || 'Unable to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeStarRating = hoverRating || formData.rating;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-lg w-full overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Gradient */}
        <div className="h-2.5 bg-gradient-to-r from-amber-400 via-brand-500 to-brand-700" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {!isAuthenticated ? (
            /* Logged-Out Prompt */
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-heading">
                Sign In to Leave a Review
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                To guarantee 100% genuine, authentic feedback from real customers across British Columbia, you must be logged into your Peakdoors account to submit a review.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/login', { state: { from: { pathname: '/reviews' } } });
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-brand-600/20"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Log In to Account</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/signup', { state: { from: { pathname: '/reviews' } } });
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </button>
              </div>
            </div>
          ) : success ? (
            /* Success Feedback */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20 animate-bounce">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-heading">
                Thank You, {user.name}!
              </h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Your review has been permanently saved to MongoDB and broadcasted in{' '}
                <span className="font-bold text-brand-600">real-time via Socket.IO</span>!
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live on Peakdoors verified board</span>
              </div>
            </div>
          ) : (
            /* Review Submission Form */
            <>
              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-2">
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Real-Time Review</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 font-heading">
                  Share Your Experience
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                  <span>Posting as:</span>
                  <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                    {user.name} ({user.email})
                  </span>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* 5 Interactive Stars */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Overall Star Rating *
                  </label>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none transition-transform hover:scale-125 active:scale-95"
                        aria-label={`Select ${star} star`}
                      >
                        <Star
                          className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                            star <= activeStarRating
                              ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-1">
                    {ratingLabels[activeStarRating]}
                  </div>
                </div>

                {/* Service Type & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Service Received *
                    </label>
                    <div className="relative">
                      <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-brand-500 outline-none bg-white text-slate-800"
                      >
                        {serviceOptions.map((opt, i) => (
                          <option key={i} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Location / Community *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Vernon, Kelowna, Salmon Arm, BC"
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Review Headline *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Prompt arrival and exceptional craftsmanship!"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Written Experience *
                  </label>
                  <textarea
                    name="comment"
                    rows="3"
                    value={formData.comment}
                    onChange={handleChange}
                    placeholder="Describe how the technician handled your door issue, responsiveness, and overall quality..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-400/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving & Broadcasting...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-900" />
                      <span>Submit Real-Time Review</span>
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;

