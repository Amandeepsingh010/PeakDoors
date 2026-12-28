import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { useSiteSettings, DEFAULT_SITE_SETTINGS } from '../context/SiteSettingsContext';
import {
  ShieldCheck,
  Trash2,
  Pencil,
  Star,
  Users,
  MessageSquare,
  FileText,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Calendar,
  MapPin,
  Phone,
  ExternalLink,
  LogOut,
  X,
  UserCog,
  Settings,
  Save,
  Award,
  Clock,
  CheckCircle,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

const QUOTE_STATUSES = ['Pending', 'Contacted', 'Scheduled', 'Completed'];

const computeAverageRating = (items) => {
  if (!items.length) return 0;
  const total = items.reduce((sum, item) => sum + (Number(item.rating) || 0), 0);
  return Number((total / items.length).toFixed(1));
};

const AdminDashboardPage = () => {
  const { user, token, loading: authLoading, isOwner, logout, syncSession } = useAuth();
  const { setSettings: setGlobalSiteSettings } = useSiteSettings();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('quotes');
  const [quotes, setQuotes] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [users, setUsers] = useState([]);
  const [ownerRecord, setOwnerRecord] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalReviews: 0,
    totalQuotes: 0,
    totalOwners: 1,
    averageRating: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Edit modal state: { type: 'quote' | 'review' | 'user', id, form }
  const [editTarget, setEditTarget] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete modal state: { type: 'quote' | 'review' | 'user' | 'owner', item }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [ownerDeleteConfirmText, setOwnerDeleteConfirmText] = useState('');

  // Owner profile edit form
  const [ownerForm, setOwnerForm] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  });
  const [savingOwner, setSavingOwner] = useState(false);

  // Live site info & counters form
  const [siteForm, setSiteForm] = useState(DEFAULT_SITE_SETTINGS);
  const [savingSite, setSavingSite] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

  const fetchOwnerData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [quotesRes, reviewsRes, usersRes, ownerRes, statsRes, settingsRes] = await Promise.all([
        fetch(`${apiUrl}/admin/quotes`, { headers }),
        fetch(`${apiUrl}/admin/reviews`, { headers }),
        fetch(`${apiUrl}/admin/users`, { headers }),
        fetch(`${apiUrl}/admin/owner/me`, { headers }),
        fetch(`${apiUrl}/admin/stats`, { headers }),
        fetch(`${apiUrl}/admin/settings`, { headers }),
      ]);

      if (!quotesRes.ok || !reviewsRes.ok || !usersRes.ok || !ownerRes.ok || !statsRes.ok || !settingsRes.ok) {
        throw new Error('Failed to load owner dashboard data.');
      }

      const [quotesData, reviewsData, usersData, ownerData, statsData, settingsData] = await Promise.all([
        quotesRes.json(),
        reviewsRes.json(),
        usersRes.json(),
        ownerRes.json(),
        statsRes.json(),
        settingsRes.json(),
      ]);

      setQuotes(quotesData.quotes || []);
      setReviews(reviewsData.reviews || []);
      setUsers(usersData.users || []);
      setOwnerRecord(ownerData.owner || null);
      if (settingsData.settings) {
        setSiteForm({ ...DEFAULT_SITE_SETTINGS, ...settingsData.settings });
      }
      setOwnerForm((prev) => ({
        ...prev,
        name: ownerData.owner?.name || '',
        email: ownerData.owner?.email || '',
        currentPassword: '',
        newPassword: '',
      }));
      setStats(
        statsData.stats || {
          totalUsers: (usersData.users || []).length,
          totalReviews: (reviewsData.reviews || []).length,
          totalQuotes: (quotesData.quotes || []).length,
          totalOwners: 1,
          averageRating: computeAverageRating(reviewsData.reviews || []),
        }
      );
    } catch (err) {
      setError(err.message || 'Error loading dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [apiUrl, token]);

  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/owner/dashboard' } }, replace: true });
      return;
    }
    if (!isOwner) return;

    fetchOwnerData();
  }, [authLoading, token, isOwner, navigate, fetchOwnerData]);

  // Keep dashboard synced with live database events
  useEffect(() => {
    if (!isOwner) return undefined;

    const socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    socket.on('reviewUpdated', (updatedReview) => {
      setReviews((prev) => {
        const next = prev.map((r) => (r._id === updatedReview._id ? updatedReview : r));
        setStats((s) => ({ ...s, averageRating: computeAverageRating(next) }));
        return next;
      });
    });

    socket.on('reviewDeleted', ({ reviewId }) => {
      setReviews((prev) => {
        const next = prev.filter((r) => r._id !== reviewId);
        setStats((s) => ({
          ...s,
          totalReviews: next.length,
          averageRating: computeAverageRating(next),
        }));
        return next;
      });
    });

    socket.on('quoteDeleted', ({ quoteId }) => {
      setQuotes((prev) => {
        const next = prev.filter((q) => q._id !== quoteId);
        setStats((s) => ({ ...s, totalQuotes: next.length }));
        return next;
      });
    });

    socket.on('userDeleted', ({ userId, deletedReviewIds = [] }) => {
      setUsers((prev) => {
        const next = prev.filter((u) => u._id !== userId);
        setStats((s) => ({ ...s, totalUsers: next.length }));
        return next;
      });
      if (deletedReviewIds.length > 0) {
        const idSet = new Set(deletedReviewIds);
        setReviews((prev) => {
          const next = prev.filter((r) => !idSet.has(r._id));
          setStats((s) => ({
            ...s,
            totalReviews: next.length,
            averageRating: computeAverageRating(next),
          }));
          return next;
        });
      }
    });

    return () => socket.disconnect();
  }, [isOwner, socketUrl]);

  const openEditQuote = (q) => {
    setEditTarget({
      type: 'quote',
      id: q._id,
      form: {
        name: q.name || '',
        phone: q.phone || '',
        city: q.city || '',
        status: q.status || 'Pending',
        message: q.message || '',
      },
    });
  };

  const openEditReview = (r) => {
    setEditTarget({
      type: 'review',
      id: r._id,
      form: {
        rating: Number(r.rating) || 5,
        title: r.title || '',
        serviceType: r.serviceType || '',
        location: r.location || '',
        comment: r.comment || '',
      },
    });
  };

  const openEditUser = (u) => {
    setEditTarget({
      type: 'user',
      id: u._id,
      form: {
        name: u.name || '',
        email: u.email || '',
      },
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTarget) return;

    setSavingEdit(true);
    setError(null);
    setFeedback(null);

    const { type, id, form } = editTarget;
    const url =
      type === 'quote'
        ? `${apiUrl}/admin/quotes/${id}`
        : type === 'review'
        ? `${apiUrl}/admin/reviews/${id}`
        : `${apiUrl}/admin/users/${id}`;

    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `Failed to update ${type}.`);

      if (type === 'quote') {
        setQuotes((prev) => prev.map((q) => (q._id === id ? data.quote : q)));
        setFeedback('Quote updated in the database.');
      } else if (type === 'review') {
        setReviews((prev) => {
          const next = prev.map((r) => (r._id === id ? data.review : r));
          setStats((s) => ({ ...s, averageRating: computeAverageRating(next) }));
          return next;
        });
        setFeedback('Review updated in the database and live website.');
      } else if (type === 'user') {
        setUsers((prev) =>
          prev.map((u) => (u._id === id ? { ...u, ...data.user } : u))
        );
        // Refresh populated author names inside reviews tab
        setReviews((prev) =>
          prev.map((r) =>
            r.userId && r.userId._id === id
              ? { ...r, userId: { ...r.userId, name: data.user.name, email: data.user.email } }
              : r
          )
        );
        setFeedback('User updated in the database.');
      }

      setEditTarget(null);
    } catch (err) {
      setError(err.message || `Could not update ${type}.`);
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'owner' && ownerDeleteConfirmText.trim() !== 'DELETE') {
      return;
    }

    setDeleting(true);
    setFeedback(null);
    setError(null);

    const { type, item } = deleteTarget;
    const endpoint =
      type === 'quote'
        ? `${apiUrl}/admin/quotes/${item._id}`
        : type === 'review'
        ? `${apiUrl}/admin/reviews/${item._id}`
        : type === 'user'
        ? `${apiUrl}/admin/users/${item._id}`
        : `${apiUrl}/admin/owner/me`;

    try {
      const res = await fetch(endpoint, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `Failed to delete ${type}.`);

      if (type === 'owner') {
        setDeleteTarget(null);
        logout();
        navigate('/', { replace: true });
        return;
      }

      if (type === 'quote') {
        setQuotes((prev) => {
          const next = prev.filter((q) => q._id !== item._id);
          setStats((s) => ({ ...s, totalQuotes: next.length }));
          return next;
        });
        setFeedback('Quote permanently deleted from the database.');
      } else if (type === 'review') {
        setReviews((prev) => {
          const next = prev.filter((r) => r._id !== item._id);
          setStats((s) => ({
            ...s,
            totalReviews: next.length,
            averageRating: computeAverageRating(next),
          }));
          return next;
        });
        setFeedback('Review permanently deleted from the database and live website.');
      } else if (type === 'user') {
        const removedReviewIds = new Set(data.deletedReviewIds || []);
        setUsers((prev) => {
          const next = prev.filter((u) => u._id !== item._id);
          setStats((s) => ({ ...s, totalUsers: next.length }));
          return next;
        });
        if (removedReviewIds.size > 0) {
          setReviews((prev) => {
            const next = prev.filter((r) => !removedReviewIds.has(r._id));
            setStats((s) => ({
              ...s,
              totalReviews: next.length,
              averageRating: computeAverageRating(next),
            }));
            return next;
          });
        }
        setFeedback(data.message || 'User permanently deleted from the database.');
      }

      setDeleteTarget(null);
    } catch (err) {
      setError(err.message || `Could not delete ${type}.`);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
      setOwnerDeleteConfirmText('');
    }
  };

  const handleSaveOwnerAccount = async (e) => {
    e.preventDefault();
    setSavingOwner(true);
    setError(null);
    setFeedback(null);

    try {
      const payload = {
        name: ownerForm.name,
        email: ownerForm.email,
      };
      if (ownerForm.newPassword) {
        payload.currentPassword = ownerForm.currentPassword;
        payload.newPassword = ownerForm.newPassword;
      }

      const res = await fetch(`${apiUrl}/admin/owner/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update owner account.');

      setOwnerRecord(data.owner);
      syncSession(data.token, data.owner);
      setOwnerForm((prev) => ({
        ...prev,
        name: data.owner.name,
        email: data.owner.email,
        currentPassword: '',
        newPassword: '',
      }));
      setFeedback('Owner account updated successfully.');
    } catch (err) {
      setError(err.message || 'Could not update owner account.');
    } finally {
      setSavingOwner(false);
    }
  };

  const handleSaveSiteSettings = async (e) => {
    e.preventDefault();
    setSavingSite(true);
    setError(null);
    setFeedback(null);

    try {
      const payload = {
        normalPhone: siteForm.normalPhone,
        emergencyPhone: siteForm.emergencyPhone,
        location: siteForm.location,
        serviceArea: siteForm.serviceArea,
        email: siteForm.email,
        openingHours: siteForm.openingHours,
        emergencyHours: siteForm.emergencyHours,
        holidays: siteForm.holidays,
        completedProjects: Number(siteForm.completedProjects),
        yearsOfExperience: Number(siteForm.yearsOfExperience),
        satisfiedClients: Number(siteForm.satisfiedClients),
      };

      const res = await fetch(`${apiUrl}/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to save site settings.');

      const merged = { ...DEFAULT_SITE_SETTINGS, ...data.settings };
      setSiteForm(merged);
      setGlobalSiteSettings(merged);
      setFeedback('Site info & live counters updated in the database and live website.');
    } catch (err) {
      setError(err.message || 'Could not update site info.');
    } finally {
      setSavingSite(false);
    }
  };

  const handleOwnerSignOut = () => {
    logout();
    navigate('/', { replace: true });
  };

  const term = searchTerm.trim().toLowerCase();

  const filteredQuotes = quotes.filter((q) => {
    if (!term) return true;
    return (
      (q.name || '').toLowerCase().includes(term) ||
      (q.phone || '').toLowerCase().includes(term) ||
      (q.city || '').toLowerCase().includes(term) ||
      (q.message || '').toLowerCase().includes(term) ||
      (q.status || '').toLowerCase().includes(term)
    );
  });

  const filteredReviews = reviews.filter((r) => {
    if (!term) return true;
    return (
      (r.userId?.name || r.name || '').toLowerCase().includes(term) ||
      (r.userId?.email || '').toLowerCase().includes(term) ||
      (r.title || '').toLowerCase().includes(term) ||
      (r.comment || '').toLowerCase().includes(term) ||
      (r.serviceType || '').toLowerCase().includes(term)
    );
  });

  const filteredUsers = users.filter((u) => {
    if (!term) return true;
    return (
      (u.name || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term) ||
      (u._id || '').toLowerCase().includes(term)
    );
  });

  if (authLoading) {
    return (
      <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center p-6">
        <Loader2 className="w-7 h-7 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-200 text-center max-w-md w-full">
          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900 font-heading">Owner Access Only</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Only the single Peakdoors owner account stored in the <code className="font-semibold">owner</code> collection can open this dashboard.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
            >
              Back to Home
            </Link>
            <Link
              to="/login"
              state={{ from: { pathname: '/owner/dashboard' } }}
              className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs hover:bg-brand-700"
            >
              Sign In as Owner
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <Breadcrumb
        title="Owner Dashboard"
        subtitle="Edit or permanently delete quotes, reviews, users, and your owner account."
        items={[{ label: 'Owner Dashboard' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Owner Only • {user?.email}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              Database Management
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={fetchOwnerData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-brand-700 hover:bg-brand-50 shadow-sm transition"
            >
              <span>Live Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleOwnerSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out as Owner</span>
            </button>
          </div>
        </div>

        {/* Feedback / Error Banners */}
        {feedback && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{feedback}</span>
            </div>
            <button onClick={() => setFeedback(null)} className="text-xs font-bold hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button onClick={() => setError(null)} className="text-xs font-bold hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Quotes</span>
              <FileText className="w-4 h-4 text-brand-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {stats.totalQuotes}
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Reviews</span>
              <MessageSquare className="w-4 h-4 text-brand-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {stats.totalReviews}
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Users</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {stats.totalUsers}
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Avg Rating</span>
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              {Number(stats.averageRating || 0).toFixed(1)}
              <span className="text-xs font-normal text-slate-400 ml-1">/ 5.0</span>
            </div>
          </div>
        </div>

        {/* Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-fit gap-1">
            {[
              { id: 'quotes', label: `Quotes (${quotes.length})`, icon: FileText },
              { id: 'reviews', label: `Reviews (${reviews.length})`, icon: MessageSquare },
              { id: 'users', label: `Users (${users.length})`, icon: Users },
              { id: 'settings', label: 'Site Info', icon: Settings },
              { id: 'owner', label: 'Owner Account', icon: UserCog },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchTerm('');
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab !== 'owner' && activeTab !== 'settings' && (
            <div className="bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2 lg:w-80">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                className="w-full text-xs sm:text-sm outline-none text-slate-800 placeholder-slate-400"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="text-xs text-slate-400 hover:text-slate-700">
                  Clear
                </button>
              )}
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
              <span className="text-xs font-medium">Loading database collections...</span>
            </div>
          ) : activeTab === 'quotes' ? (
            filteredQuotes.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <FileText className="w-9 h-9 mx-auto text-slate-300 mb-2" />
                <p className="text-sm font-semibold">No quotes found.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredQuotes.map((q) => (
                  <div
                    key={q._id}
                    className="p-5 sm:p-6 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm sm:text-base text-slate-900">{q.name}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">
                          {q.status || 'Pending'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{q.message}</p>
                      <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-xs text-slate-500 pt-1">
                        <a href={`tel:${q.phone}`} className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
                          <Phone className="w-3 h-3" />
                          <span>{q.phone}</span>
                        </a>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{q.city}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{new Date(q.createdAt).toLocaleString()}</span>
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 self-end md:self-center flex items-center gap-2">
                      <button
                        onClick={() => openEditQuote(q)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ type: 'quote', item: q })}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : activeTab === 'reviews' ? (
            filteredReviews.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <MessageSquare className="w-9 h-9 mx-auto text-slate-300 mb-2" />
                <p className="text-sm font-semibold">No reviews found.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredReviews.map((r) => {
                  const authorName = r.userId?.name || 'Deleted User';
                  const authorEmail = r.userId?.email || 'N/A';

                  return (
                    <div
                      key={r._id}
                      className="p-5 sm:p-6 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm sm:text-base text-slate-900">{authorName}</span>
                          <span className="text-xs text-slate-400">{authorEmail}</span>
                          <div className="flex items-center gap-0.5 text-amber-400 ml-1">
                            {[...Array(Number(r.rating) || 5)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                            <span className="ml-1 text-xs font-bold text-slate-700">
                              {Number(r.rating || 5).toFixed(1)}
                            </span>
                          </div>
                        </div>
                        {r.title && (
                          <h4 className="text-sm font-bold text-slate-900">&ldquo;{r.title}&rdquo;</h4>
                        )}
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                          &ldquo;{r.comment}&rdquo;
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs text-slate-500 pt-1">
                          {r.serviceType && (
                            <span className="bg-brand-50 text-brand-700 font-semibold px-2 py-0.5 rounded">
                              {r.serviceType}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{r.location || 'British Columbia'}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{new Date(r.createdAt).toLocaleString()}</span>
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0 self-end md:self-center flex items-center gap-2">
                        <button
                          onClick={() => openEditReview(r)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => setDeleteTarget({ type: 'review', item: r })}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : activeTab === 'users' ? (
            filteredUsers.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <Users className="w-9 h-9 mx-auto text-slate-300 mb-2" />
                <p className="text-sm font-semibold">No users found.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <div
                    key={u._id}
                    className="p-5 sm:p-6 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs">
                          {(u.name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-sm sm:text-base text-slate-900">{u.name}</span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {u.reviewCount || 0} review{u.reviewCount === 1 ? '' : 's'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 pl-10">{u.email}</p>
                      <p className="text-[11px] text-slate-400 pl-10">
                        ID: {u._id} • Joined {new Date(u.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="shrink-0 self-end md:self-center flex items-center gap-2">
                      <button
                        onClick={() => openEditUser(u)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ type: 'user', item: u })}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete User</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : activeTab === 'settings' ? (
            /* Live Site Info & Counters Tab */
            <form onSubmit={handleSaveSiteSettings} className="p-6 sm:p-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-heading">
                    Live Website Info &amp; Counters
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Changes save to MongoDB and update across the live website immediately in real time.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={savingSite}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition disabled:opacity-50"
                >
                  {savingSite ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save &amp; Publish Live</span>
                </button>
              </div>

              {/* Contact & Location */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand-600" />
                  <span>Phone Numbers, Email &amp; Location</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Emergency Phone Number (24/7 Line)
                    </label>
                    <input
                      type="text"
                      required
                      value={siteForm.emergencyPhone}
                      onChange={(e) => setSiteForm((p) => ({ ...p, emergencyPhone: e.target.value }))}
                      placeholder="+1-604-815-7754"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Normal / Office Phone Number
                    </label>
                    <input
                      type="text"
                      required
                      value={siteForm.normalPhone}
                      onChange={(e) => setSiteForm((p) => ({ ...p, normalPhone: e.target.value }))}
                      placeholder="+1-604-815-8898"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Business Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={siteForm.email}
                      onChange={(e) => setSiteForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Peakdoors604@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Location (Real-Time)
                    </label>
                    <input
                      type="text"
                      required
                      value={siteForm.location}
                      onChange={(e) => setSiteForm((p) => ({ ...p, location: e.target.value }))}
                      placeholder="Vernon, BC"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Service Area Description
                    </label>
                    <input
                      type="text"
                      value={siteForm.serviceArea}
                      onChange={(e) => setSiteForm((p) => ({ ...p, serviceArea: e.target.value }))}
                      placeholder="Serving Vernon, Kelowna, Armstrong..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Hours & Holidays */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Opening Hours &amp; Holidays</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Regular Opening Hours
                    </label>
                    <input
                      type="text"
                      required
                      value={siteForm.openingHours}
                      onChange={(e) => setSiteForm((p) => ({ ...p, openingHours: e.target.value }))}
                      placeholder="Mon - Sat: 7:00 AM – 8:00 PM"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Emergency Dispatch Label
                    </label>
                    <input
                      type="text"
                      required
                      value={siteForm.emergencyHours}
                      onChange={(e) => setSiteForm((p) => ({ ...p, emergencyHours: e.target.value }))}
                      placeholder="24/7 Emergency Dispatch"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Holidays / Holiday Notice
                    </label>
                    <input
                      type="text"
                      value={siteForm.holidays}
                      onChange={(e) => setSiteForm((p) => ({ ...p, holidays: e.target.value }))}
                      placeholder="e.g. Closed Dec 25, 24/7 emergency dispatch available"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Live Animated Counters */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Real-Time Performance Counters (Home Page)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-600" />
                      <span>Completed Projects</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={siteForm.completedProjects}
                      onChange={(e) => setSiteForm((p) => ({ ...p, completedProjects: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-lg font-black text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      <span>Years of Experience</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={siteForm.yearsOfExperience}
                      onChange={(e) => setSiteForm((p) => ({ ...p, yearsOfExperience: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-lg font-black text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Satisfied Clients</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={siteForm.satisfiedClients}
                      onChange={(e) => setSiteForm((p) => ({ ...p, satisfiedClients: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-lg font-black text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </form>
          ) : (
            /* Owner Account Tab */
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleSaveOwnerAccount} className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-heading">
                    Edit Owner Profile
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Stored in the singleton <code className="font-semibold">owner</code> MongoDB collection (ID: {ownerRecord?._id || '—'}).
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerForm.name}
                    onChange={(e) => setOwnerForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={ownerForm.email}
                    onChange={(e) => setOwnerForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <span className="text-xs font-semibold text-slate-500 block">
                    Change Password (optional)
                  </span>
                  <input
                    type="password"
                    value={ownerForm.currentPassword}
                    onChange={(e) => setOwnerForm((p) => ({ ...p, currentPassword: e.target.value }))}
                    placeholder="Current password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                  <input
                    type="password"
                    value={ownerForm.newPassword}
                    onChange={(e) => setOwnerForm((p) => ({ ...p, newPassword: e.target.value }))}
                    placeholder="New password (min 6 characters)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingOwner}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition disabled:opacity-50"
                >
                  {savingOwner ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Save Owner Account</span>}
                </button>
              </form>

              <div className="lg:col-span-5">
                <div className="p-5 sm:p-6 rounded-2xl border border-red-200 bg-red-50/70 space-y-3">
                  <h4 className="text-base font-black text-red-900 font-heading">
                    Delete Owner Account
                  </h4>
                  <p className="text-xs text-red-800 leading-relaxed">
                    Permanently deletes your own owner ID from the <code className="font-semibold">owner</code> collection in MongoDB and signs you out immediately. After deleting, a new owner can sign up using the owner access code.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOwnerDeleteConfirmText('');
                      setDeleteTarget({ type: 'owner', item: ownerRecord || user });
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete My Owner ID</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setEditTarget(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center"
              aria-label="Close edit dialog"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl font-black text-slate-900 font-heading mb-4">
              Edit {editTarget.type === 'quote' ? 'Quote' : editTarget.type === 'review' ? 'Review' : 'User'}
            </h3>

            <form onSubmit={handleSaveEdit} className="space-y-3.5">
              {editTarget.type === 'quote' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Name</label>
                      <input
                        type="text"
                        required
                        value={editTarget.form.name}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, name: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
                      <input
                        type="text"
                        required
                        value={editTarget.form.phone}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, phone: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={editTarget.form.city}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, city: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                      <select
                        value={editTarget.form.status}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, status: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                      >
                        {QUOTE_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={editTarget.form.message}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, message: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </>
              )}

              {editTarget.type === 'review' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Rating (1–5)</label>
                      <select
                        value={editTarget.form.rating}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, rating: Number(e.target.value) } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Star{n === 1 ? '' : 's'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
                      <input
                        type="text"
                        value={editTarget.form.location}
                        onChange={(e) =>
                          setEditTarget((p) => ({ ...p, form: { ...p.form, location: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={editTarget.form.title}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, title: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Service Type</label>
                    <input
                      type="text"
                      value={editTarget.form.serviceType}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, serviceType: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Comment</label>
                    <textarea
                      rows={4}
                      required
                      value={editTarget.form.comment}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, comment: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </>
              )}

              {editTarget.type === 'user' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={editTarget.form.name}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, name: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={editTarget.form.email}
                      onChange={(e) =>
                        setEditTarget((p) => ({ ...p, form: { ...p.form, email: e.target.value } }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditTarget(null)}
                  disabled={savingEdit}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {savingEdit ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Save Changes</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900 text-center font-heading">
              {deleteTarget.type === 'owner'
                ? 'Delete Your Owner Account?'
                : `Permanently Delete ${
                    deleteTarget.type === 'quote'
                      ? 'Quote'
                      : deleteTarget.type === 'review'
                      ? 'Review'
                      : 'User'
                  }?`}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 text-center mt-2 leading-relaxed">
              {deleteTarget.type === 'quote' && (
                <>
                  This permanently deletes <strong>{deleteTarget.item.name}&apos;s quote</strong> from MongoDB.
                </>
              )}
              {deleteTarget.type === 'review' && (
                <>
                  This permanently deletes <strong>{deleteTarget.item.userId?.name || 'this user'}&apos;s review</strong> from MongoDB and the live website.
                </>
              )}
              {deleteTarget.type === 'user' && (
                <>
                  This permanently deletes <strong>{deleteTarget.item.name}</strong> ({deleteTarget.item.email}) and their{' '}
                  <strong>{deleteTarget.item.reviewCount || 0} associated review(s)</strong> from MongoDB and the live website.
                </>
              )}
              {deleteTarget.type === 'owner' && (
                <>
                  This permanently deletes your owner ID from the <code>owner</code> collection and signs you out immediately. Type <strong>DELETE</strong> below to confirm.
                </>
              )}
            </p>

            {deleteTarget.type === 'owner' && (
              <input
                type="text"
                value={ownerDeleteConfirmText}
                onChange={(e) => setOwnerDeleteConfirmText(e.target.value)}
                placeholder="Type DELETE to confirm"
                className="w-full mt-4 px-3.5 py-2.5 rounded-xl border border-red-300 text-sm text-center font-bold outline-none focus:ring-2 focus:ring-red-500"
              />
            )}

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setDeleteTarget(null);
                  setOwnerDeleteConfirmText('');
                }}
                disabled={deleting}
                className="py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={
                  deleting ||
                  (deleteTarget.type === 'owner' && ownerDeleteConfirmText.trim() !== 'DELETE')
                }
                className="py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md transition disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Confirm Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
