import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  Shield,
  Calendar,
  Lock,
  Trash2,
  Star,
  Loader2,
  AlertCircle,
  CheckCircle2,
  LogOut,
  PenLine,
  LayoutDashboard,
  ShieldAlert,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

const ProfilePage = () => {
  const { user, token, logout, updateProfile, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [updateMsg, setUpdateMsg] = useState(null);
  const [updateError, setUpdateError] = useState(null);
  const [updating, setUpdating] = useState(false);

  // User's own reviews
  const [myReviews, setMyReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setName(user.name);

    const fetchMyReviews = async () => {
      try {
        const res = await fetch(`${apiUrl}/reviews/my-reviews`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setMyReviews(data.reviews || []);
        }
      } catch (err) {
        console.warn('Could not load user reviews:', err.message);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchMyReviews();
  }, [user, token, navigate, apiUrl]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdateMsg(null);
    setUpdateError(null);
    setUpdating(true);

    try {
      const payload = { name };
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }

      await updateProfile(payload);
      setUpdateMsg('Profile updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setUpdateError(err.message || 'Failed to update profile.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    setDeleting(true);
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

      setMyReviews((prev) => prev.filter((r) => r._id !== reviewId));
      setDeleteConfirmId(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <Breadcrumb
        title="My Account"
        subtitle="Manage your customer credentials, view your submitted reviews, and track your overhead door service history."
        items={[{ label: 'Account Profile' }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Owner Quick Banner */}
        {isAdmin && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-brand-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-brand-800/60">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base">Owner Mode Active</h4>
                <p className="text-xs text-slate-300">
                  Manage and permanently remove customer quotes and reviews from the Owner Dashboard.
                </p>
              </div>
            </div>
            <Link
              to="/owner/dashboard"
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Open Owner Dashboard</span>
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Profile Card & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-6 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 font-heading">
                    {user.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isAdmin
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-brand-50 text-brand-700'
                      }`}
                    >
                      {isAdmin ? 'Owner Account' : 'Verified Customer'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{user.email}</span>
                  </p>
                </div>
              </div>

              {updateMsg && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{updateMsg}</span>
                </div>
              )}

              {updateError && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{updateError}</span>
                </div>
              )}

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Update Account Info
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-500 block mb-2">
                    Change Password (Optional)
                  </span>
                  <div className="space-y-2">
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Current password"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (min 6 characters)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  {updating ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Save Changes</span>}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <button
                  onClick={handleLogout}
                  className="w-full py-3 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{isAdmin ? 'Sign Out as Owner' : 'Sign Out of Account'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Customer's Reviews */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <h3 className="text-xl font-black text-slate-900 font-heading">
                    My Submitted Reviews
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Reviews posted under this account. Only the owner can remove published reviews.
                  </p>
                </div>
                <Link
                  to="/reviews"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 text-xs font-bold transition"
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Write New</span>
                </Link>
              </div>

              {loadingReviews ? (
                <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
                  <span className="text-xs font-medium">Fetching your reviews...</span>
                </div>
              ) : myReviews.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
                    <Star className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800">No reviews yet</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    You haven’t submitted a customer review yet. Share your experience with your garage door service!
                  </p>
                  <Link
                    to="/reviews"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-transform hover:scale-105"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span>Leave a Review on Peakdoors</span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {myReviews.map((r) => (
                    <div
                      key={r._id}
                      className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all relative group"
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <div className="flex items-center gap-1 text-amber-400 mb-1">
                            {[...Array(r.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                            <span className="ml-1 text-xs font-bold text-slate-700">
                              {r.rating}.0
                            </span>
                          </div>
                          {r.serviceType && (
                            <span className="inline-block text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md mb-1">
                              {r.serviceType}
                            </span>
                          )}
                          <h4 className="font-bold text-sm text-slate-900">"{r.title}"</h4>
                        </div>

                        {/* Only the owner can delete reviews */}
                        {isAdmin && (
                          <div>
                            {deleteConfirmId === r._id ? (
                              <div className="flex items-center gap-1.5 animate-in fade-in">
                                <button
                                  onClick={() => handleDeleteReview(r._id)}
                                  disabled={deleting}
                                  className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                                >
                                  {deleting ? '...' : 'Yes, Delete'}
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(null)}
                                  className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs font-semibold"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirmId(r._id)}
                                className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition"
                                title="Delete this review"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed italic mb-3">
                        "{r.comment}"
                      </p>

                      <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200/60 pt-2">
                        <span>Submitted on {new Date(r.createdAt).toLocaleDateString()}</span>
                        <span className="text-emerald-600 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Published</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
