import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';

const CallToActionBanner = () => {
  const { isAuthenticated } = useAuth();
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  return (
    <section className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 py-12 sm:py-16 border-y border-brand-700/40 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Left Side Required Text */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free Consultation & Estimate</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Ready to start your door project today? Request Your Quote Today
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base">
              Get an accurate estimate, tailored architectural options, and guaranteed quick installation turnaround.
            </p>
          </div>

          {/* Right Side Required Button Redirecting to Contact Form */}
          <div className="shrink-0">
            {isAuthenticated ? (
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 shadow-xl shadow-amber-500/20 transition-all hover:scale-105 active:scale-100"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5 text-slate-900" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setAuthPromptOpen(true)}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 shadow-xl shadow-amber-500/20 transition-all hover:scale-105 active:scale-100"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5 text-slate-900" />
              </button>
            )}
          </div>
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

export default CallToActionBanner;
