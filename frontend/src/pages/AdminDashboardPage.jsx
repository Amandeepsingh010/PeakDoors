import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ShieldAlert,
  Trash2,
  Star,
  Users,
  MessageSquare,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  ArrowLeft,
  Calendar,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

const AdminDashboardPage = () => {
  const { user, token, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [deleteModalReview, setDeleteModalReview] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    if (!isAdmin) {
      navigate('/');
      return;
    }

    fetchAdminData();
  }, [token, isAdmin, navigate]);

  const fetchAdminData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [reviewsRes, statsRes] = await Promise.all([
        fetch(`${apiUrl}/admin/reviews`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${apiUrl}/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (!reviewsRes.ok || !statsRes.ok) {
        throw new Error('Failed to load administrative data.');
      }

      const reviewsData = await reviewsRes.json();
      const statsData = await statsRes.json();

      setReviews(reviewsData.reviews || []);
      setStats(statsData.stats || null);
    } catch (err) {
      setError(err.message || 'Error loading dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async () => {
    if (!deleteModalReview) return;
    setDeletingId(deleteModalReview._id);

    try {
      const res = await fetch(`${apiUrl}/admin/reviews/${deleteModalReview._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Delete failed.');
      }

      setReviews((prev) => prev.filter((r) => r._id !== deleteModalReview._id));
      if (stats) {
        setStats((prev) => ({
          ...prev,
          totalReviews: Math.max(0, prev.totalReviews - 1),
        }));
      }
      setDeleteModalReview(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredReviews = reviews.filter((r) => {
    const term = searchTerm.toLowerCase();
    const name = (r.userId?.name || r.name || '').toLowerCase();
    const email = (r.userId?.email || '').toLowerCase();
    const comment = (r.comment || '').toLowerCase();
    const title = (r.title || '').toLowerCase();
    return name.includes(term) || email.includes(term) || comment.includes(term) || title.includes(term);
  });

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-200 text-center max-w-md">
          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900 font-heading">Access Denied</h2>
          <p className="text-xs text-slate-600 mt-2">
            You must be logged in as an administrator to access the review moderation dashboard.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block px-6 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs"
          >
            Sign In with Admin Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <Breadcrumb
        title="Admin Review Dashboard"
        subtitle="Live review moderation & platform management for Peakdoors."
        items={[{ label: 'Admin Dashboard' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Top Controls Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Owner Moderation Portal</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              Manage Customer Reviews
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAdminData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 shadow-md transition"
            >
              <span>View Public Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Metrics Row */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Reviews</span>
                <MessageSquare className="w-4 h-4 text-brand-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                {stats.totalReviews}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Live customer feedback</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Average Rating</span>
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                {stats.averageRating} <span className="text-xs font-normal text-slate-400">/ 5.0</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Across all services</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Registered Users</span>
                <Users className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                {stats.totalUsers}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Accounts in database</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Real-Time Sync</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-emerald-600 font-heading">
                Active
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Socket.IO instant broadcast</p>
            </div>
          </div>
        )}

        {/* Search bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 mb-6 flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer name, email, or comment keywords..."
            className="w-full text-xs sm:text-sm outline-none text-slate-800 placeholder-slate-400"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-slate-400 hover:text-slate-600 px-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Reviews Table / List */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">
              Published Reviews ({filteredReviews.length})
            </h3>
            <span className="text-xs text-slate-400">
              Showing newest first • Real-time database sync
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
              <span className="text-xs font-medium">Loading reviews from database...</span>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <MessageSquare className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-semibold">No reviews matching your search.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredReviews.map((r) => {
                const authorName = r.userId?.name || r.name || 'Anonymous Customer';
                const authorEmail = r.userId?.email || 'Guest submission';
                const authorRole = r.userId?.role || 'customer';

                return (
                  <div
                    key={r._id}
                    className="p-6 hover:bg-slate-50/60 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                  >
                    <div className="space-y-2 max-w-3xl">
                      {/* Customer Info Header */}
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs">
                          {authorName.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-sm text-slate-900">{authorName}</span>
                        <span className="text-xs text-slate-400">({authorEmail})</span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            authorRole === 'admin'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {authorRole}
                        </span>

                        <div className="flex items-center gap-0.5 text-amber-400 ml-2">
                          {[...Array(r.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                          <span className="ml-1 text-xs font-bold text-slate-700">
                            {r.rating}.0
                          </span>
                        </div>
                      </div>

                      {/* Title & Comment */}
                      {r.title && (
                        <h4 className="text-sm font-bold text-slate-900">"{r.title}"</h4>
                      )}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                        "{r.comment}"
                      </p>

                      {/* Meta Pills */}
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                        {r.serviceType && (
                          <span className="bg-brand-50 text-brand-700 font-semibold px-2 py-0.5 rounded">
                            {r.serviceType}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{r.location || 'British Columbia'}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{new Date(r.createdAt).toLocaleString()}</span>
                        </span>
                      </div>
                    </div>

                    {/* Admin Delete Action */}
                    <div className="shrink-0 self-end md:self-center">
                      <button
                        onClick={() => setDeleteModalReview(r)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-all hover:scale-105"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Review</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalReview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900 text-center font-heading">
              Delete Customer Review?
            </h3>
            <p className="text-xs text-slate-600 text-center mt-2 leading-relaxed">
              Are you sure you want to permanently delete the review by{' '}
              <strong className="text-slate-900">
                {deleteModalReview.userId?.name || deleteModalReview.name || 'this customer'}
              </strong>
              ? This action will immediately remove the review from all connected users via Socket.IO.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => setDeleteModalReview(null)}
                className="py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteReview}
                disabled={Boolean(deletingId)}
                className="py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition disabled:opacity-50 flex items-center justify-center gap-1"
              >
                {deletingId ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Confirm Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
