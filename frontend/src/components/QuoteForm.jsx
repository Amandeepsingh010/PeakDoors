import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles, Phone, User, MapPin, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';

const QuoteForm = () => {
  const { token, isAuthenticated } = useAuth();
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null,
    responseMsg: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated || !token) {
      setAuthPromptOpen(true);
      return;
    }

    setStatus({ submitting: true, success: false, error: null, responseMsg: '' });

    // Client-side quick validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.city.trim() || !formData.message.trim()) {
      setStatus({
        submitting: false,
        success: false,
        error: 'Please fill out all required fields.',
        responseMsg: '',
      });
      return;
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong while submitting.');
      }

      setStatus({
        submitting: false,
        success: true,
        error: null,
        responseMsg: data.message || 'Your quote request has been received! Our technician will reach out within 15 minutes.',
      });

      // Clear form
      setFormData({
        name: '',
        phone: '',
        city: '',
        message: '',
      });
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        error: err.message || 'Unable to connect to the server. Please try calling us directly at +1-604-815-7754.',
        responseMsg: '',
      });
    }
  };

  return (
    <section id="quote-form" className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14 lg:-mt-20 mb-16">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Top Accent bar */}
        <div className="h-2 bg-gradient-to-r from-brand-700 via-brand-500 to-amber-500" />

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-8 border-b border-slate-100 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fast 15-Minute Response</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
                Request a Free Instant Quote
              </h2>
              <p className="mt-1 text-slate-500 text-sm sm:text-base">
                Tell us about your garage door project or repair need. No obligations, 100% free estimates.
              </p>
            </div>
            <div className="mt-4 md:mt-0 text-xs text-slate-500 flex items-center justify-center md:justify-end gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-medium text-slate-700">Technicians Online Now</span>
            </div>
          </div>

          {/* Feedback messages */}
          {status.success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 animate-in fade-in duration-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">Quote Request Received!</h4>
                <p className="text-xs sm:text-sm mt-0.5">{status.responseMsg}</p>
              </div>
            </div>
          )}

          {status.error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3 animate-in fade-in duration-200">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">Submission Error</h4>
                <p className="text-xs sm:text-sm mt-0.5">{status.error}</p>
              </div>
            </div>
          )}

          {/* Quote Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Miller"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-800 text-sm bg-slate-50/50 hover:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 (604) 555-0199"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-800 text-sm bg-slate-50/50 hover:bg-white transition-all"
                  />
                </div>
              </div>

              {/* City Field */}
              <div>
                <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  City / Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Vernon, Kelowna, Armstrong, Salmon Arm"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-800 text-sm bg-slate-50/50 hover:bg-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Project Message / Issue Description <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your garage door model, problem (broken spring, snapped cable, off-track), or desired new door style..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-slate-800 text-sm bg-slate-50/50 hover:bg-white transition-all"
                />
              </div>
            </div>

            {/* Form Footer with Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-400 text-center sm:text-left">
                🔒 Your privacy is secure. We never share your contact details.
              </p>

              <button
                type="submit"
                disabled={status.submitting}
                className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 shadow-lg shadow-brand-600/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed group cursor-pointer"
              >
                {status.submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting Quote...</span>
                  </>
                ) : (
                  <>
                    <span>Submit</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <AuthPromptModal
        isOpen={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        action="Request a Quote"
        returnTo="/contact-us"
      />
    </section>
  );
};

export default QuoteForm;
