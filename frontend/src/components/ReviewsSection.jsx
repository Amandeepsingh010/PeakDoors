import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import {
  Star,
  Quote,
  CheckCircle2,
  MessageSquareHeart,
  PenLine,
  MapPin,
  Calendar,
  Sparkles,
  Trash2,
  Loader2,
  ShieldCheck,
  ArrowUpDown,
  Radio,
  ChevronDown,
} from 'lucide-react';
import ReviewModal from './ReviewModal';

const ReviewsSection = () => {
  const { user, token, isAdmin } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [modalOpen, setModalOpen] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [newReviewIds, setNewReviewIds] = useState(new Set());
  const [deletingId, setDeletingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // 1. Initial Fetch from MongoDB
  const fetchReviewsFromDB = async () => {
    try {
      const res = await fetch(`${apiUrl}/reviews`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
          if (data.stats) {
            setStats(data.stats);
          }
        }
      }
    } catch (err) {
      console.warn('Could not fetch reviews from MongoDB:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviewsFromDB();
  }, [apiUrl]);

  // 2. Real-Time Socket.IO Integration
  useEffect(() => {
    const socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
    });

    socket.on('connect', () => {
      setSocketConnected(true);
    });

    socket.on('disconnect', () => {
      setSocketConnected(false);
    });

    // Listen for real-time new review submissions
    socket.on('newReview', (incomingReview) => {
      setReviews((prev) => {
        // Prevent duplicate reviews if already received via local API response
        const exists = prev.some((r) => r._id === incomingReview._id);
        if (exists) return prev;

        const updated = [incomingReview, ...prev];

        // Recalculate stats dynamically
        const sum = updated.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
        const avg = Number((sum / updated.length).toFixed(1));
        const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        updated.forEach((r) => {
          const star = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
          breakdown[star] = (breakdown[star] || 0) + 1;
        });

        setStats({
          averageRating: avg,
          totalReviews: updated.length,
          breakdown,
        });

        return updated;
      });

      // Highlight new review with pulse effect
      setNewReviewIds((prev) => {
        const next = new Set(prev);
        next.add(incomingReview._id);
        return next;
      });

      setTimeout(() => {
        setNewReviewIds((prev) => {
          const next = new Set(prev);
          next.delete(incomingReview._id);
          return next;
        });
      }, 7000);
    });

    // Listen for real-time review edits by owner
    socket.on('reviewUpdated', (updatedReview) => {
      setReviews((prev) => {
        const updated = prev.map((r) => (r._id === updatedReview._id ? updatedReview : r));
        const sum = updated.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
        const avg = updated.length > 0 ? Number((sum / updated.length).toFixed(1)) : 0;
        const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        updated.forEach((r) => {
          const star = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
          breakdown[star] = (breakdown[star] || 0) + 1;
        });
        setStats({ averageRating: avg, totalReviews: updated.length, breakdown });
        return updated;
      });
    });

    // Listen for real-time review deletions (owner)
    socket.on('reviewDeleted', ({ reviewId }) => {
      setReviews((prev) => {
        const updated = prev.filter((r) => r._id !== reviewId);

        // Recalculate stats
        if (updated.length === 0) {
          setStats({
            averageRating: 0,
            totalReviews: 0,
            breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          });
          return updated;
        }

        const sum = updated.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
        const avg = Number((sum / updated.length).toFixed(1));
        const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        updated.forEach((r) => {
          const star = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
          breakdown[star] = (breakdown[star] || 0) + 1;
        });

        setStats({
          averageRating: avg,
          totalReviews: updated.length,
          breakdown,
        });

        return updated;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [socketUrl]);

  // Handle local submission immediately
  const handleReviewSubmittedLocally = (createdReview) => {
    setReviews((prev) => {
      const exists = prev.some((r) => r._id === createdReview._id);
      if (exists) return prev;
      return [createdReview, ...prev];
    });

    setNewReviewIds((prev) => {
      const next = new Set(prev);
      next.add(createdReview._id);
      return next;
    });

    setTimeout(() => {
      setNewReviewIds((prev) => {
        const next = new Set(prev);
        next.delete(createdReview._id);
        return next;
      });
    }, 7000);
  };

  // Delete review action
  const handleDeleteReview = async (reviewId) => {
    setDeletingId(reviewId);
    try {
      const res = await fetch(`${apiUrl}/reviews/${reviewId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete review.');
      }

      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      setDeleteConfirmId(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Filter & Sort Logic
  const filteredReviews = reviews.filter((r) => {
    if (filter === '5') return Number(r.rating) === 5;
    if (filter === '4') return Number(r.rating) === 4;
    if (filter === 'repairs') {
      const t = (r.serviceType || '').toLowerCase();
      return t.includes('repair') || t.includes('spring') || t.includes('cable') || t.includes('panel');
    }
    if (filter === 'installations') {
      const t = (r.serviceType || '').toLowerCase();
      return t.includes('installation') || t.includes('door') || t.includes('glass') || t.includes('carriage');
    }
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'highest') {
      return (Number(b.rating) || 0) - (Number(a.rating) || 0);
    }
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  const visibleReviews = sortedReviews.slice(0, visibleCount);

  const formatReviewDate = (dateString) => {
    if (!dateString) return 'Recently';
    try {
      const d = new Date(dateString);
      const now = new Date();
      const diffMs = now - d;
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} min ago`;
      if (diffHours < 24) return `${diffHours} hr ago`;
      if (diffDays < 7) return `${diffDays} days ago`;

      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return 'Recently';
    }
  };

  return (
    <section id="reviews" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <MessageSquareHeart className="w-3.5 h-3.5 text-brand-600" />
            <span>Verified Customer Reviews</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 lowercase">
              <span
                className={`w-2 h-2 rounded-full ${
                  socketConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                }`}
              />
              {socketConnected ? 'Socket.IO live' : 'connecting'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-heading tracking-tight">
            What Our Clients Say About Peakdoors
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Real experiences from homeowners, architects, and facility managers across Vernon, Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland, and nearby cities.
          </p>
        </div>

        {/* Rating Dashboard Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 mb-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Big Score */}
            <div className="lg:col-span-4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
              <div className="flex items-baseline justify-center lg:justify-start gap-3">
                <span className="text-5xl sm:text-6xl font-black text-slate-900 font-heading">
                  {stats.averageRating.toFixed(1)}
                </span>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                  / 5.0
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400 mt-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 drop-shadow-sm" />
                ))}
              </div>

              <div className="text-sm font-semibold text-slate-700">
                Based on <span className="text-brand-600 font-bold">{stats.totalReviews}</span> verified reviews in MongoDB
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Authenticated & Verified Submissions</span>
              </div>
            </div>

            {/* Rating Breakdown Bars */}
            <div className="lg:col-span-5 space-y-2 text-xs">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = stats.breakdown[star] || 0;
                const percentage = stats.totalReviews > 0 ? Math.round((count / stats.totalReviews) * 100) : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="w-12 font-bold text-slate-600 flex items-center gap-1">
                      {star} <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                    </span>
                    <div className="flex-grow bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-10 text-right font-medium text-slate-500">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Write a Review Button */}
            <div className="lg:col-span-3 text-center lg:text-right border-t lg:border-t-0 border-slate-100 pt-6 lg:pt-0">
              <button
                onClick={() => setModalOpen(true)}
                className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-black text-sm shadow-xl shadow-amber-400/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <PenLine className="w-4 h-4 text-slate-950" />
                <span>Write a Customer Review</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2">
                {user ? `Signed in as ${user.name}` : 'Login required to submit'}
              </p>
            </div>
          </div>
        </div>

        {/* Filter and Sorting Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="text-slate-400 hidden sm:inline mr-1">Filter by:</span>
            {[
              { id: 'all', label: 'All Reviews' },
              { id: '5', label: '5-Star Only' },
              { id: 'repairs', label: 'Repair Services' },
              { id: 'installations', label: 'New Installations' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full transition-colors ${
                  filter === f.id
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs text-slate-600 self-end sm:self-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rating</option>
            </select>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((sk) => (
              <div
                key={sk}
                className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200 animate-pulse space-y-4"
              >
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="space-y-2">
                  <div className="h-3 bg-slate-100 rounded w-full" />
                  <div className="h-3 bg-slate-100 rounded w-5/6" />
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-slate-200" />
                  <div className="h-3 bg-slate-200 rounded w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleReviews.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              No Reviews Found
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-sm mx-auto">
              {filter !== 'all'
                ? 'No reviews match your current filter selection. Try selecting "All Reviews".'
                : 'Be the first customer to share your experience with Peakdoors!'}
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="mt-6 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md"
            >
              Write First Review
            </button>
          </div>
        ) : (
          /* Reviews Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleReviews.map((review) => {
              const isJustAdded = newReviewIds.has(review._id);
              const authorName = review.userId?.name || review.name || 'Verified Customer';
              const canDelete = isAdmin;

              return (
                <div
                  key={review._id}
                  className={`bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border transition-all duration-300 flex flex-col justify-between relative group ${
                    isJustAdded
                      ? 'ring-2 ring-amber-400 bg-amber-50/20 border-amber-300 scale-[1.02]'
                      : 'border-slate-200/80 hover:-translate-y-1'
                  }`}
                >
                  {/* Subtle top quote decoration */}
                  <div className="absolute top-6 right-6 text-slate-100 group-hover:text-brand-100 transition-colors pointer-events-none">
                    <Quote className="w-10 h-10 fill-current" />
                  </div>

                  <div>
                    {/* Rating & Status Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(review.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                        <span className="ml-1.5 text-xs font-bold text-slate-600">
                          {(Number(review.rating) || 5).toFixed(1)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {isJustAdded ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full animate-pulse">
                            <Sparkles className="w-3 h-3" />
                            <span>Live!</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Verified</span>
                          </span>
                        )}

                        {/* Delete Button (Owner only) */}
                        {canDelete && (
                          <div className="relative">
                            {deleteConfirmId === review._id ? (
                              <div className="absolute right-0 top-0 bg-white shadow-xl rounded-xl p-2 border border-slate-200 z-20 flex items-center gap-1.5 animate-in fade-in">
                                <button
                                  onClick={() => handleDeleteReview(review._id)}
                                  disabled={deletingId === review._id}
                                  className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] rounded"
                                >
                                  {deletingId === review._id ? '...' : 'Confirm'}
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(null)}
                                  className="px-1.5 py-1 bg-slate-100 text-slate-600 text-[10px] rounded font-semibold"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirmId(review._id)}
                                className="text-slate-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50 transition"
                                title="Owner: Delete review permanently"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Service Badge */}
                    {review.serviceType && (
                      <div className="inline-block text-[11px] font-semibold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-md mb-2.5">
                        {review.serviceType}
                      </div>
                    )}

                    {/* Title */}
                    {review.title && (
                      <h3 className="text-base font-bold text-slate-900 mb-2 font-heading leading-snug">
                        "{review.title}"
                      </h3>
                    )}

                    {/* Comment */}
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                      "{review.comment}"
                    </p>
                  </div>

                  {/* Author Card Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-amber-500 text-white font-bold flex items-center justify-center text-xs shadow-sm">
                        {authorName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                          {authorName}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <MapPin className="w-3 h-3 text-brand-500 shrink-0" />
                          <span>{review.location || 'British Columbia'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{formatReviewDate(review.createdAt)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More Button if more reviews exist */}
        {sortedReviews.length > visibleCount && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs uppercase tracking-wider shadow-sm transition"
            >
              <span>Load More Reviews ({sortedReviews.length - visibleCount} remaining)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bottom Callout banner */}
        <div className="mt-16 bg-gradient-to-r from-brand-900 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full inline-block mb-3">
              We Value Your Voice
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Recently Had Your Overhead Door Serviced?
            </h3>
            <p className="text-slate-300 text-sm mt-2">
              Tell us about your experience. Your real-time review appears immediately for all visitors via Socket.IO and helps keep Peakdoors accountable to the highest standard.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="shrink-0 px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-xl shadow-amber-400/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <PenLine className="w-4 h-4 text-slate-950" />
            <span>Leave a Customer Review</span>
          </button>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onReviewSubmitted={handleReviewSubmittedLocally}
      />
    </section>
  );
};

export default ReviewsSection;

